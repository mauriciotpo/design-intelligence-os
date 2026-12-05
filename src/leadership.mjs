import { validateFeature } from './feature-record.mjs';
export { sample } from './leadership-fixture.mjs';

export function validateLeadership(data) {
  const features = new Map(data.features.map(record => [`${record.id}@${record.version}`, validateFeature(record)]));
  const snapshots = new Map(data.snapshots.map(snapshot => [snapshot.id, snapshot]));
  if (features.size !== data.features.length || snapshots.size !== data.snapshots.length ||
      !snapshots.has(data.defaultSnapshot) || snapshots.get(data.defaultSnapshot).status !== 'verified') {
    throw new Error('Expected unique revisions and a verified default.');
  }
  for (const snapshot of snapshots.values()) {
    if (!/^[a-f0-9]{40}$/.test(snapshot.baseline) || !/^FY\d{2}-Q[1-4]$/.test(snapshot.quarter) ||
        !['verified', 'forecast', 'approved', 'experimental'].includes(snapshot.status) ||
        !snapshot.market || !snapshot.evidence || (snapshot.parent && !snapshots.has(snapshot.parent))) {
      throw new Error(`${snapshot.id}: invalid snapshot manifest.`);
    }
    const lineage = new Set([snapshot.id]);
    for (let parent = snapshot.parent; parent; parent = snapshots.get(parent)?.parent) {
      if (lineage.has(parent)) throw new Error(`${snapshot.id}: cyclic lineage.`);
      lineage.add(parent);
    }
    const routes = new Set(snapshot.routes.map(route => route.id));
    if (!routes.size || routes.size !== snapshot.routes.length ||
        snapshot.routes.some(route => route.links.some(target => !routes.has(target)))) {
      throw new Error(`${snapshot.id}: invalid navigation.`);
    }
    for (const [featureId, version] of Object.entries(snapshot.versions)) {
      const feature = features.get(`${featureId}@${version}`);
      if (!feature || ![snapshot.market, 'global'].includes(feature.market) ||
          feature.touchpoints.some(({route}) => !routes.has(route)) ||
          feature.dependencies.some(id => !Object.hasOwn(snapshot.versions, id)) ||
          (snapshot.status === 'verified' && !feature.milestones?.release) ||
          (['verified', 'approved'].includes(snapshot.status) && feature.conflicts?.some(conflict => !conflict.resolution))) {
        throw new Error(`${snapshot.id}: incompatible feature ${featureId}@${version}.`);
      }
    }
  }
  return {features, snapshots};
}

export function projectView(data, {snapshotId = data.defaultSnapshot, route, featureId} = {}) {
  const {features, snapshots} = validateLeadership(data);
  const snapshot = snapshots.get(snapshotId);
  if (!snapshot) throw new Error('Snapshot not found.');
  const nextRoute = snapshot.routes.find(page => page.id === route) ?? snapshot.routes[0];
  const feature = Object.hasOwn(snapshot.versions, featureId) ?
    features.get(`${featureId}@${snapshot.versions[featureId]}`) : null;
  const announcements = [];
  if (route && nextRoute.id !== route) announcements.push('This page is unavailable in this snapshot. Opened the entry page.');
  if (featureId && !feature) announcements.push('This feature is unavailable in this snapshot. Showing all features.');
  const changes = feature?.touchpoints ?? Object.entries(snapshot.versions)
    .flatMap(([id, version]) => features.get(`${id}@${version}`).touchpoints);
  return {snapshot, route: nextRoute, feature, announcements, changes};
}

