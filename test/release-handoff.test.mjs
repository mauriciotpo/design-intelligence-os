import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { verifyHandoff } from '../src/release-handoff.mjs';

const release = 'releases/collection-v1.md';
const handoff = `# Collection v1

## Released build

- Revision: aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
- Evidence: Approved release log 24

## What changed

Eligible collection requests can now show a confirmation.

## Verification

Keyboard and recovery paths passed in the reviewed build.

## Shared context

- Product: updated — The released collection eligibility rule was added.
- Design: unchanged — No shared pattern changed.

## Approvals

Product and Design accepted release log 24.

## Follow-up

Product will measure successful requests next month.
`;
const productChange = {path: 'PRODUCT.md', status: 'M'};
const newHandoff = {path: release, status: 'A'};

test('release handoff accepts an explained update and an unchanged design file', () => {
  assert.deepEqual(verifyHandoff([productChange, newHandoff], () => handoff, 'collection-v1'),
    {status: 'passed', releases: [release]});
  assert.equal(verifyHandoff([{path: 'README.md', status: 'M'}], () => assert.fail('Read unexpected release')).status,
    'not-applicable');
});

test('release handoff fails when a record or claimed shared update is missing', () => {
  assert.throws(() => verifyHandoff([], () => '', 'collection-v1'), /new release handoff/);
  assert.throws(() => verifyHandoff([productChange], () => ''), /new release handoff/);
  assert.throws(() => verifyHandoff([newHandoff], () => handoff), /marked updated but its change is missing/);
  assert.throws(() => verifyHandoff([productChange, newHandoff, {path: 'DESIGN.md', status: 'M'}], () => handoff),
    /Explain shared context changes.*DESIGN.md/);
  assert.throws(() => verifyHandoff([productChange, {path: 'releases/payments-v9.md', status: 'A'}],
    () => handoff, 'collection-v1'), /requires a new releases\/collection-v1\.md/);
});

test('release handoff rejects mutable revisions, placeholder text and edits to historical records', () => {
  assert.throws(() => verifyHandoff([productChange, newHandoff], () => handoff.replace(/a{40}/, 'latest')), /immutable/);
  assert.throws(() => verifyHandoff([productChange, newHandoff], () => handoff.replace('Product and Design accepted release log 24.', '<APPROVAL>')),
    /complete the "Approvals"/);
  assert.throws(() => verifyHandoff([{path: release, status: 'D'}], () => ''), /prior handoffs are retained/);
  assert.throws(() => verifyHandoff([{path: 'releases/CollectionV1.md', status: 'A'}], () => ''), /lowercase-hyphenated/);
  assert.throws(() => verifyHandoff([{path: 'source-of-truth/example/fy27-q3-v1.json', status: 'M'}], () => ''),
    /published snapshots are immutable/);
  assert.equal(verifyHandoff([{path: 'source-of-truth/example/catalog.json', status: 'M'}], () => '').status, 'not-applicable');
});

test('handoff CLI checks committed changes from a release branch against main', context => {
  const cwd = mkdtempSync(join(tmpdir(), 'bca-release-'));
  context.after(() => rmSync(cwd, {force: true, recursive: true}));
  const git = (...args) => execFileSync('git', args, {cwd, stdio: 'pipe'});
  const script = fileURLToPath(new URL('../src/release-handoff.mjs', import.meta.url));
  const check = () => spawnSync(process.execPath, [script, 'main'], {
    cwd, encoding: 'utf8', env: {...process.env, GITHUB_HEAD_REF: 'release/collection-v1'}
  });
  git('init', '-b', 'main');
  git('config', 'user.name', 'Fixture author');
  git('config', 'user.email', 'fixture@example.invalid');
  writeFileSync(join(cwd, 'PRODUCT.md'), '# Product\n');
  git('add', 'PRODUCT.md');
  git('-c', 'commit.gpgsign=false', 'commit', '-m', 'Fixture baseline');
  git('switch', '-c', 'release/collection-v1');
  assert.equal(check().status, 1);
  mkdirSync(join(cwd, 'releases'));
  writeFileSync(join(cwd, release), handoff);
  writeFileSync(join(cwd, 'PRODUCT.md'), '# Product\nEligible collection requests show a confirmation.\n');
  git('add', 'PRODUCT.md', release);
  git('-c', 'commit.gpgsign=false', 'commit', '-m', 'Synthetic release handoff');
  const result = check();
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).status, 'passed');
});
