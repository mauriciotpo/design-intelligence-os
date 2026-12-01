import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadSourceOfTruth, viewSourceOfTruth } from '../src/source-of-truth.mjs';

const read = name => JSON.parse(readFileSync(new URL(`../source-of-truth/example/${name}.json`, import.meta.url)));

test('quarter and feature selection preserves the journey and pins a revision', () => {
  const source = loadSourceOfTruth(read('catalog'), read);
  const current = viewSourceOfTruth(source);
  assert.equal(current.quarter, 'FY27-Q3');
  assert.equal(current.scope, 'synthetic');
  assert.equal(current.status, 'as-is');
  assert.ok(current.journey.steps.some(step => step.id === 'recovery'));
  const planned = viewSourceOfTruth(source, 'FY27-Q4', 'collection-window', 'fy27-q4-v1');
  assert.equal(planned.status, 'planned');
  assert.equal(planned.parent, current.revision);
  assert.deepEqual(planned.focus, ['window']);
  assert.equal(planned.journey.steps.length, 5);
  assert.throws(() => viewSourceOfTruth(source, 'FY27-Q3', 'collection-window'), /not available/);
  assert.throws(() => viewSourceOfTruth(source, 'FY27-Q3', 'all', 'fy27-q4-v1'), /not available in FY27-Q3/);
});

test('earlier quarter revisions stay available after the current view changes', () => {
  const catalog = read('catalog');
  catalog.quarters['FY27-Q3'] = {selected: 'fy27-q3-v2', history: ['fy27-q3-v1', 'fy27-q3-v2']};
  const source = loadSourceOfTruth(catalog, id => id === 'fy27-q3-v2' ?
    {...read('fy27-q3-v1'), id, parent: 'fy27-q3-v1', evidence: 'Second version'} : read(id));
  assert.equal(viewSourceOfTruth(source).revision, 'fy27-q3-v2');
  assert.equal(viewSourceOfTruth(source, 'FY27-Q3', 'all', 'fy27-q3-v1').revision, 'fy27-q3-v1');
});

test('catalog rejects broken lineage, missing transitions and a planned default', () => {
  const catalog = read('catalog');
  assert.throws(() => loadSourceOfTruth(catalog, id => id === 'fy27-q4-v1' ?
    {...read(id), parent: id} : read(id)), /cyclic lineage/);
  assert.throws(() => loadSourceOfTruth(catalog, id => {
    const snapshot = read(id);
    snapshot.journey.steps[0].next[0].to = 'missing';
    return snapshot;
  }), /invalid step or transition/);
  assert.throws(() => loadSourceOfTruth({...catalog, defaultQuarter: 'FY27-Q4'}, read), /default quarter/);
});
