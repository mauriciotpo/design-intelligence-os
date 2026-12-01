import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const example = new URL('../source-of-truth/example/', import.meta.url);
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const quarterId = /^FY[0-9]{2}-Q[1-4]$/;
const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const validId = value => typeof value === 'string' && slug.test(value);
const read = name => JSON.parse(readFileSync(new URL(name, example), 'utf8'));

function assertJourney(snapshot) {
  const {features, journey} = snapshot;
  if (!features || Array.isArray(features) || typeof features !== 'object' ||
      Object.entries(features).some(([id, feature]) => id === 'all' || !slug.test(id) ||
        !nonempty(feature?.name) || !['included', 'planned'].includes(feature.status) ||
        (snapshot.status === 'as-is' && feature.status === 'planned')) ||
      !nonempty(journey?.name) || !Array.isArray(journey.steps)) {
    throw new Error(`${snapshot.id}: invalid feature registry or journey.`);
  }
  const steps = new Map(journey.steps.map(step => [step?.id, step]));
  if (steps.size !== journey.steps.length || !steps.has(journey.entry) ||
      journey.steps.some(step => !step || !validId(step.id) || !nonempty(step.label) ||
        (step.feature !== undefined && !Object.hasOwn(features, step.feature)) || !Array.isArray(step.next) ||
        step.next.some(edge => !steps.has(edge?.to) || !nonempty(edge.when)))) {
    throw new Error(`${snapshot.id}: invalid step or transition.`);
  }
  const visit = [journey.entry];
  const visited = new Set();
  while (visit.length) {
    const id = visit.pop();
    if (visited.has(id)) continue;
    visited.add(id);
    visit.push(...steps.get(id).next.map(edge => edge.to));
  }
  if (visited.size !== steps.size || !journey.steps.some(step => step.next.length === 0) ||
      Object.keys(features).some(id => !journey.steps.some(step => step.feature === id))) {
    throw new Error(`${snapshot.id}: a step or feature is disconnected, or the journey has no outcome.`);
  }
}

export function loadSourceOfTruth(catalog, loadSnapshot) {
  const snapshots = new Map();
  if (catalog?.schemaVersion !== 1 || catalog.scope !== 'synthetic' ||
      !Object.hasOwn(catalog.quarters ?? {}, catalog.defaultQuarter)) {
    throw new Error('Expected the versioned synthetic source-of-truth catalog.');
  }
  for (const [quarter, {selected, history}] of Object.entries(catalog.quarters)) {
    if (!quarterId.test(quarter) || !Array.isArray(history) || !history.includes(selected)) {
      throw new Error(`Invalid history for ${quarter}.`);
    }
    for (const id of history) {
      if (!validId(id) || snapshots.has(id)) throw new Error(`Invalid or duplicated snapshot: ${id}.`);
      const snapshot = loadSnapshot(id);
      if (snapshot?.id !== id || snapshot.quarter !== quarter || !['as-is', 'planned'].includes(snapshot.status) ||
          !nonempty(snapshot.evidence) || (snapshot.status === 'planned' && !snapshot.parent)) {
        throw new Error(`Invalid source or lineage for ${id}.`);
      }
      assertJourney(snapshot);
      snapshots.set(id, snapshot);
    }
  }
  for (const {id, parent} of snapshots.values()) {
    const ancestors = new Set([id]);
    let ancestor = parent;
    while (ancestor !== null) {
      if (!snapshots.has(ancestor) || ancestors.has(ancestor)) throw new Error(`Broken or cyclic lineage for ${id}.`);
      ancestors.add(ancestor);
      ancestor = snapshots.get(ancestor).parent;
    }
  }
  if (snapshots.get(catalog.quarters[catalog.defaultQuarter].selected).status !== 'as-is') {
    throw new Error('The default quarter must select an As-Is view.');
  }
  return {catalog, snapshots};
}

export function viewSourceOfTruth({catalog, snapshots}, quarter = catalog.defaultQuarter, feature = 'all', revision) {
  if (!Object.hasOwn(catalog.quarters, quarter)) throw new Error(`Unknown fiscal quarter: ${quarter}.`);
  const period = catalog.quarters[quarter];
  const snapshotId = revision ?? period.selected;
  if (!period.history.includes(snapshotId)) throw new Error(`Snapshot ${snapshotId} is not available in ${quarter}.`);
  const snapshot = snapshots.get(snapshotId);
  if (feature !== 'all' && !Object.hasOwn(snapshot.features, feature)) {
    throw new Error(`Feature ${feature} is not available in ${snapshotId}.`);
  }
  const focus = snapshot.journey.steps.filter(step => feature === 'all' || step.feature === feature).map(step => step.id);
  return {scope: catalog.scope, quarter, feature, revision: snapshotId, status: snapshot.status, parent: snapshot.parent,
    evidence: snapshot.evidence, quarterOptions: Object.keys(catalog.quarters), revisionOptions: period.history,
    featureOptions: [{id: 'all', name: 'All features'}, ...Object.entries(snapshot.features).map(([id, value]) => ({id, ...value}))],
    journey: snapshot.journey, focus};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const source = loadSourceOfTruth(read('catalog.json'), id => read(`${id}.json`));
    console.log(JSON.stringify(viewSourceOfTruth(source, ...process.argv.slice(2)), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
