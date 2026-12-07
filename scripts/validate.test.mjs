import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, cpSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, frontmatter, markdownLinks, checkSkills, checkLinks, checkRecords, checkAgentsAndHooks } from './validate.mjs';
import { bundleSkill } from './build-bundle.mjs';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function copyRepo() {
  const dir = mkdtempSync(join(tmpdir(), 'bca-di-'));
  cpSync(repo, dir, {recursive: true, verbatimSymlinks: true, filter: src => !src.includes(`${repo}/.git`) && !src.includes('node_modules') && !src.includes(`${repo}/dist`)});
  return dir;
}

test('the repository itself passes', () => {
  const {errors, skills} = validate(repo);
  assert.deepEqual(errors, []);
  assert.ok(skills.length >= 14);
  assert.ok(skills.includes('bca-design'));
});

test('frontmatter parses name and description', () => {
  assert.deepEqual(frontmatter('---\nname: prd\ndescription: Write PRDs\n---\nbody'), {name: 'prd', description: 'Write PRDs'});
  assert.equal(frontmatter('no frontmatter'), null);
});

test('links inside code are ignored', () => {
  assert.deepEqual(markdownLinks('[a](x.md) `[b](y.md)`\n```\n[c](z.md)\n```'), ['x.md']);
});

test('a skill whose name does not match its folder, or is missing from AGENTS.md, fails', () => {
  const root = copyRepo();
  mkdirSync(join(root, 'skills/new-skill'));
  writeFileSync(join(root, 'skills/new-skill/SKILL.md'), '---\nname: other\ndescription: x\n---\n');
  const {errors} = checkSkills(root);
  assert.ok(errors.some(e => e.includes('must match folder')));
  assert.ok(errors.some(e => e.includes('does not mention `new-skill`')));
  assert.ok(errors.some(e => e.includes('discovery link missing')));
});

test('a skill without description fails', () => {
  const root = copyRepo();
  mkdirSync(join(root, 'skills/bare'));
  writeFileSync(join(root, 'skills/bare/SKILL.md'), '---\nname: bare\n---\n');
  assert.ok(checkSkills(root).errors.some(e => e.includes('description is required')));
});

test('broken relative links are reported', () => {
  const root = copyRepo();
  writeFileSync(join(root, 'context/broken.md'), 'See [missing](nowhere.md) and [web](https://example.com).');
  const errors = checkLinks(root);
  assert.equal(errors.filter(e => e.includes('broken.md')).length, 1);
});

test('decision records need date, status and an index entry; releases need sections', () => {
  const root = copyRepo();
  writeFileSync(join(root, 'context/decisions/0002-something.md'), '# 0002 — something\n');
  writeFileSync(join(root, 'releases/2026-12-x.md'), '# X\n## What shipped\n');
  const errors = checkRecords(root);
  assert.ok(errors.some(e => e.includes('needs Date and Status')));
  assert.ok(errors.some(e => e.includes('add 0002-something.md to the index')));
  assert.ok(errors.some(e => e.includes('missing "## What we learned"')));
});

test('playbooks may only reference skills and agents that exist', () => {
  const root = copyRepo();
  writeFileSync(join(root, 'skills/discovery/SKILL.md'), '---\nname: discovery\ndescription: x\n---\nRun `skills/ghost-skill` with `design-critic`.\n');
  const names = checkSkills(root).names;
  assert.ok(checkAgentsAndHooks(root, names).some(e => e.includes('missing skill "ghost-skill"')));
});

test('the bundle router points at kb/ and keeps the frontmatter', () => {
  const text = bundleSkill(readFileSync(join(repo, 'skills/bca-design/SKILL.md'), 'utf8'), 'abc123');
  assert.match(text, /^---\nname: bca-design\n/);
  assert.match(text, /the `kb\/` folder next to this file/);
  assert.doesNotMatch(text, /repository root, or the plugin root/);
  assert.match(text, /commit `abc123`/);
});

test('initiative briefs are checked and exported for the timeline app', async () => {
  const {readInitiatives, checkInitiatives} = await import('./export-initiatives.mjs');
  const root = copyRepo();
  mkdirSync(join(root, 'initiatives/saved-search-alerts'));
  writeFileSync(join(root, 'initiatives/saved-search-alerts/brief.md'), '---\nid: saved-search-alerts\ntitle: Alerts\ntrack: delivery\nquarter: FY27-Q4\nrelease: 2027-04-15\nflag: buyer-web.saved-search-alerts\npages: /search, /account/alerts\n---\n');
  assert.deepEqual(checkInitiatives(root), []);
  const [item] = readInitiatives(root);
  assert.deepEqual(item.pages, ['/search', '/account/alerts']);
  writeFileSync(join(root, 'initiatives/saved-search-alerts/brief.md'), '---\nid: other\ntrack: delivery\nquarter: Q4\n---\n');
  const errors = checkInitiatives(root);
  assert.ok(errors.some(e => e.includes('id must equal')));
  assert.ok(errors.some(e => e.includes('quarter must look like')));
  assert.ok(errors.some(e => e.includes('need flag and release')));
});

test('source-of-truth proposals need a sign-off date for ADD/UPDATE', async () => {
  const {checkProposals} = await import('./export-initiatives.mjs');
  const root = copyRepo();
  mkdirSync(join(root, 'source-of-truth/proposals/FY27-Q3'), {recursive: true});
  writeFileSync(join(root, 'source-of-truth/proposals/FY27-Q3/free-text-search.md'), '---\ninitiative: free-text-search\nquarter: FY27-Q3\nchange: ADD\nstatus: proposed\n---\n');
  assert.ok(checkProposals(root).some(e => e.includes('need a signed_off date')));
  writeFileSync(join(root, 'source-of-truth/proposals/FY27-Q3/free-text-search.md'), '---\ninitiative: free-text-search\nquarter: FY27-Q3\nchange: ADD\nstatus: proposed\nsigned_off: 2026-11-20\n---\n');
  assert.deepEqual(checkProposals(root), []);
});

test('the timeline feed derives flags and flags work that needs the owner', async () => {
  const {buildFeed} = await import('./export-initiatives.mjs');
  const root = copyRepo();
  mkdirSync(join(root, 'initiatives/free-text-search'));
  writeFileSync(join(root, 'initiatives/free-text-search/brief.md'), '---\nid: free-text-search\ntitle: Free text search\ntrack: delivery\nquarter: FY27-Q3\nsigned_off: 2026-11-20\nrelease: 2027-01-15\nflag: buyer-web.free-text-search\npages: /search\n---\n');
  const feed = buildFeed(root, new Date('2026-12-07'));
  assert.equal(feed.schema, 1);
  assert.deepEqual(feed.flags[0], {flag: 'buyer-web.free-text-search', initiative: 'free-text-search', title: 'Free text search', quarter: 'FY27-Q3', on_from: '2027-01-15', track: 'delivery', pages: ['/search']});
  assert.ok(feed.attention.some(a => a.reason.includes('no source-of-truth proposal yet')));
});

test('the workflow explorer data is consistent and its markdown is current', async () => {
  const {stages, edges, lanes} = await import('../site/assets/workflow.mjs');
  const ids = new Set(stages.map(s => s.id));
  for (const [from, to] of edges) assert.ok(ids.has(from) && ids.has(to), `edge ${from} → ${to}`);
  const skills = new Set(checkSkills(repo).names);
  for (const s of stages) for (const k of s.skills) assert.ok(skills.has(k), `${s.id} references unknown skill ${k}`);
  for (const s of stages) assert.ok(lanes.some(l => l.id === s.lane));
  const {workflowMarkdown} = await import('./build-site.mjs');
  assert.equal(readFileSync(join(repo, 'site/workflow.md'), 'utf8'), await workflowMarkdown());
});
