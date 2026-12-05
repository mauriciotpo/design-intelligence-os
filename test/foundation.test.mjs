import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { read, render, resolve, root } from '../src/core.mjs';
import { compareCaptures } from '../src/browser.mjs';
import { probe } from '../src/hosts.mjs';
import { teamContext, teamRoute } from '../src/team.mjs';
import { auditInventory } from '../src/inventory.mjs';
import { deliveryPreflight } from '../src/delivery.mjs';

const project = () => read('fixture/project.json');
const cli = (context, target = 'fixture') => {
  const folder = mkdtempSync(join(tmpdir(), 'bca-test-'));
  context.after(() => rmSync(folder, {recursive: true, force: true}));
  const run = (...args) => spawnSync(process.execPath, ['src/cli.mjs', ...args], {
    cwd: root, encoding: 'utf8', env: {...process.env, BCA_RUN_DIR: folder}
  });
  const report = () => JSON.parse(readFileSync(join(folder, 'report.json')));
  const created = run('bootstrap', target);
  assert.equal(created.status, 0);
  assert.equal(created.stdout.trim(), `Created ${join(folder, 'project.json')}`);
  return {run, report, folder};
};

test('fixture renders the imported layout, field, action and token values', () => {
  const html = render(project(), 'de');
  assert.match(html, /lang="de".*<meta/);
  assert.match(html, /<label for="code">/);
  assert.match(html, /<button type="submit">/);
  assert.match(html, /gap: 16px/);
});

for (const [label, change, error] of [
  ['wrong token', state => { state.tokens.gap = 'color.text'; }, /Token mapping/],
  ['invented component', state => { state.slots.input = 'InventedInput'; }, /Component or layout mapping/],
  ['unapproved extra slot', state => { state.slots.extra = 'StatusRegion'; }, /Component or layout mapping/],
  ['missing mapping', state => { delete state.slots.layout; }, /Component or layout mapping/],
  ['incorrect version', state => { state.packageVersion = '9.0.0'; }, /version/]
]) {
  test(`rejects ${label}`, () => {
    const state = project();
    change(state);
    assert.throws(() => resolve(state), error);
  });
}

test('static check reports fixture status and preserves state across bootstrap attempts', context => {
  const {run, report} = cli(context);
  assert.equal(run('bootstrap').status, 1);
  assert.equal(run('propose', 'Synthetic missing pattern', 'No compatible slot').status, 0);
  assert.equal(run('check', '--static').status, 2);
  assert.equal(report().gates.reuse.status, 'passed');
  assert.equal(report().gates.browser.status, 'untested');
  assert.equal(report().gates.review.status, 'blocked');
  assert.equal(report().release, 'blocked');
  assert.equal(report().proposals[0].status, 'pending');
});

test('missing source access fails the SuperCharge workflow before reuse or browser work', context => {
  const {run, report} = cli(context, 'supercharge');
  assert.equal(run('check').status, 1);
  assert.equal(report().gates['source-access'].status, 'failed');
  assert.equal(report().firstUnfinished, 'source-access');
  assert.equal(report().gates.reuse.status, 'untested');
  assert.equal(report().gates.browser.status, 'untested');
});

test('persisted report rejects missing trace evidence', context => {
  const {run, report, folder} = cli(context);
  assert.equal(run('check', '--static').status, 2);
  assert.equal(run('verify-trace').status, 0);
  const edited = report();
  edited.trace.pop();
  writeFileSync(join(folder, 'report.json'), JSON.stringify(edited));
  assert.equal(run('verify-trace').status, 1);
});

test('visual comparison rejects changed image bytes', () => {
  assert.throws(() => compareCaptures({engine: 'test', images: {initial: 'unchanged'}},
    {engine: 'test', captures: {initial: Buffer.from('changed')}}), /Screenshot changed: initial/);
});

test('host probes distinguish adapter presence from runtime activation', () => {
  for (const host of ['chatgpt', 'codex', 'claude', 'cursor', 'copilot']) {
    assert.equal(probe(host).instructionActivation, 'untested');
    assert.equal(probe(host).internalSourceAccess, 'blocked');
  }
});

test('resume detects stale inputs, added project state and deleted files', () => {
  const first = teamContext();
  assert.equal(first.status, 'initial');
  assert.equal(teamContext(first).status, 'unchanged');
  first.inputs['PRODUCT.md'] = '0'.repeat(64);
  first.inputs['old-guide.md'] = '0'.repeat(64);
  const next = teamContext(first, project());
  assert.equal(next.status, 'changed');
  assert.deepEqual(next.changed.map(change => change.file), ['PRODUCT.md', 'project-state', 'old-guide.md']);
  assert.throws(() => teamContext({schemaVersion: 1, inputs: {'PRODUCT.md': 'broken'}}), /context snapshot/);
});

test('resume finds new feature docs, README edits and removed design files', context => {
  const folder = mkdtempSync(join(tmpdir(), 'bca-inputs-'));
  context.after(() => rmSync(folder, {recursive: true, force: true}));
  const base = pathToFileURL(folder + '/');
  mkdirSync(join(folder, 'features', 'collection'), {recursive: true});
  writeFileSync(join(folder, 'README.md'), 'Initial');
  writeFileSync(join(folder, 'DESIGN.md'), 'Initial');
  const first = teamContext(undefined, undefined, base);
  writeFileSync(join(folder, 'README.md'), 'Updated');
  writeFileSync(join(folder, 'features', 'collection', 'BRIEF.md'), 'New brief');
  rmSync(join(folder, 'DESIGN.md'));
  assert.deepEqual(teamContext(first, undefined, base).changed.map(change => change.file),
    ['README.md', 'features/collection/BRIEF.md', 'DESIGN.md']);
});

test('stage and fidelity routing never claims execution or enables unpinned skills', () => {
  const fidelity = teamRoute('design');
  assert.equal(fidelity.plan.find(entry => entry.id === 'taste').disposition, 'excluded');
  assert.equal(fidelity.plan.find(entry => entry.id === 'impeccable').use, 'Compare to reference; log optional changes separately.');
  assert.equal(teamRoute('design', 'explore').plan.find(entry => entry.id === 'taste').disposition, 'fallback');
  assert.equal(teamRoute('develop').plan.find(entry => entry.id === 'ponytail').version, null);
  assert.ok(teamRoute('qa').plan.every(entry => entry.execution === 'unverified'));
  assert.throws(() => teamRoute('unknown'), /Choose discover/);
});

test('context CLI resumes a saved snapshot and links current check evidence', context => {
  const {run, folder, report} = cli(context);
  const snapshot = join(folder, 'accepted.json');
  const original = run('context');
  assert.equal(original.status, 0);
  writeFileSync(snapshot, original.stdout);
  assert.equal(run('check', '--static').status, 2);
  const resumed = JSON.parse(run('context', snapshot).stdout);
  assert.equal(resumed.status, 'unchanged');
  assert.equal(resumed.runEvidence, 'current-build');
  assert.equal(resumed.firstUnfinished, report().firstUnfinished);
  const updated = {...project(), reviews: [{role: 'QA', status: 'untested'}]};
  writeFileSync(join(folder, 'project.json'), JSON.stringify(updated));
  const changed = JSON.parse(run('context', snapshot).stdout);
  assert.equal(changed.runEvidence, 'stale');
  assert.equal(changed.changed[0].file, 'project-state');
});

test('inventory gives all 16 Jakub skills distinct criteria and intent-specific routes', () => {
  const {entries, count} = auditInventory();
  assert.equal(count, 101);
  assert.equal(entries.filter(entry => entry.kind === 'candidate' && entry.group === 'video-motion-3d').length, 10);
  assert.equal(entries.filter(entry => entry.group === 'jakub').length, 16);
  const layout = teamRoute('qa', 'fidelity', ['layout']).plan;
  assert.equal(layout.find(entry => entry.id === 'jakub.better-layout').execution, 'unverified');
  assert.ok(!layout.some(entry => entry.id === 'jakub.better-motion'));
  assert.equal(teamRoute('prototype', 'explore', ['autonomous']).plan.find(entry => entry.id === 'jakub.afk').disposition, 'blocked');
  assert.equal(teamRoute('qa', 'fidelity', ['boundaries']).plan.find(entry => entry.id === 'jakub.break').userInvoked, true);
  assert.equal(teamRoute('design', 'fidelity', ['alternatives']).plan.find(entry => entry.id === 'jakub.variant').disposition, 'excluded');
  assert.throws(() => teamRoute('qa', 'fidelity', ['imaginary']), /Unknown intent/);
  assert.throws(() => teamRoute('delivery', 'explore', ['autonomous']), /Intent not supported in delivery: autonomous/);
});

test('intake and retro link a current report without claiming external execution', context => {
  const {run, report, folder} = cli(context);
  const intake = JSON.parse(run('intake', 'qa', 'fidelity', 'layout,accessibility').stdout);
  assert.deepEqual(intake.context.map(entry => entry.path), ['PRODUCT.md', 'DESIGN.md']);
  assert.equal(run('check', '--static').status, 2);
  const current = report();
  assert.equal(current.routing.status, 'matched');
  const layout = current.routing.plan.find(entry => entry.id === 'jakub.better-layout');
  assert.equal(layout.execution, 'unverified');
  assert.equal(layout.fallbackEvidence.status, 'untested');
  assert.equal(JSON.parse(run('retro').stdout).status, 'pending-human-review');
  assert.equal(run('intake', 'delivery', 'explore', 'video').status, 0);
  assert.match(run('retro').stderr, /Report is stale/);
  assert.equal(JSON.parse(run('context').stdout).runEvidence, 'stale');
  assert.equal(run('check', '--static').status, 2);
  assert.equal(JSON.parse(run('retro').stdout).routing.stage, 'delivery');
  writeFileSync(join(folder, 'project.json'), JSON.stringify({...project(), revision: 2}));
  assert.equal(run('retro').status, 1);
  assert.equal(run('check', '--static').status, 2);
  assert.equal(report().routing.status, 'stale');
});

test('video preflight rejects stale, unsupported or changed evidence and never starts rendering', () => {
  const report = {build: 'test', captures: {'desktop-en-initial': 'image'}, gates: {
    browser: {status: 'passed'}, visual: {status: 'passed'}, trace: {status: 'passed'}
  }};
  const manifest = {build: 'test', approval: {build: 'test', scope: 'synthetic-rehearsal', owner: 'demo', reference: 'demo note'},
    storyboard: 'Show initial state', captionsPlan: 'Review transcript', captures: ['desktop-en-initial'],
    claims: [{kind: 'hypothesis', text: 'May improve success', source: 'Test fixture brief'}]};
  assert.equal(deliveryPreflight(manifest, report, () => 'image').preflight, 'passed');
  assert.equal(deliveryPreflight(manifest, report, () => 'image').render, 'blocked');
  assert.equal(deliveryPreflight(manifest, report, () => 'changed').preflight, 'blocked');
  assert.equal(deliveryPreflight({...manifest, build: 'stale'}, report, () => 'image').preflight, 'blocked');
  assert.equal(deliveryPreflight({...manifest, claims: [{...manifest.claims[0], kind: 'measured'}]}, report, () => 'image').preflight, 'blocked');
  assert.equal(deliveryPreflight({...manifest, captures: ['../other']}, report, () => assert.fail('Unexpected file lookup')).preflight, 'blocked');
});
