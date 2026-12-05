import test from 'node:test';
import assert from 'node:assert/strict';
import { decisionAlerts } from '../src/decisions.mjs';
import { validateFeature } from '../src/feature-record.mjs';
import { projectView, sample } from '../src/leadership.mjs';

test('decision intake surfaces provenance and distinguishes similar work from a changed rule', () => {
  const record = {
    id: 'decision-1', status: 'approved', feature: 'feature-1', designer: 'designer-1',
    date: '2026-01-02', approver: 'owner-1', source: 'source-1',
    market: 'market-1', touchpoints: ['touchpoint-1'], ruleId: 'rule-1', approvedValue: 'required'
  };
  const query = {market: record.market, touchpoints: record.touchpoints};
  const [precedent] = decisionAlerts([record], query);
  assert.equal(precedent.type, 'precedent');
  assert.equal(precedent.question, null);
  const [conflict] = decisionAlerts([record], {...query, ruleId: 'rule-1', proposedValue: 'optional'});
  assert.equal(conflict.type, 'potential-conflict');
  assert.ok(conflict.question);
  for (const field of ['feature', 'designer', 'date', 'approver', 'source']) {
    assert.equal(conflict.previous[field], record[field]);
  }
  assert.equal(conflict.previous.rationale, null);
  assert.deepEqual(decisionAlerts([{...record, status: 'experimental'}], query), []);
});

test('delivery dates do not imply release and cancelled discovery cannot commit', () => {
  const record = sample.features[0];
  assert.equal(validateFeature(record).milestones.release, undefined);
  assert.throws(() => validateFeature({...record, discoveryDecision: 'Cancel'}), /cannot create a commitment/);
  assert.throws(() => validateFeature({...record, milestones: {...record.milestones, release: '2027-02-02'},
    milestoneEvidence: {...record.milestoneEvidence, release: {source: 'forecast'}}}), /verified evidence/);
});

test('one revision applies across routes while unavailable focus is announced', () => {
  const selection = {snapshotId: 'fy27-q4-v1', featureId: 'vehicle-availability'};
  for (const route of ['list', 'detail']) {
    const view = projectView(sample, {...selection, route});
    assert.equal(view.route.id, route);
    assert.match(view.route.body, /availability/);
    assert.equal(view.snapshot.status, 'forecast');
    assert.equal(view.changes.length, 2);
  }
  const previous = projectView(sample, {...selection, snapshotId: 'fy27-q3-v1', route: 'detail'});
  assert.equal(previous.route.id, 'detail');
  assert.doesNotMatch(previous.route.body, /availability/);
  assert.equal(previous.feature, null);
  assert.equal(previous.announcements.length, 1);
});

test('a later forecast does not alter a pin and unresolved conflicts cannot enter approved scope', () => {
  const original = sample.snapshots[1];
  const newer = {...original, id: 'fy27-q4-v2', parent: original.id, versions: {}};
  const expanded = {...sample, snapshots: [...sample.snapshots, newer]};
  assert.equal(projectView(expanded, {snapshotId: original.id}).snapshot, original);
  assert.deepEqual(projectView(expanded, {snapshotId: newer.id}).changes, []);
  const conflicting = {...sample, snapshots: [sample.snapshots[0], {...original, status: 'approved'}],
    features: [{...sample.features[0], conflicts: [{ruleId: 'rule-1'}]}]};
  assert.throws(() => projectView(conflicting), /incompatible feature/);
});
