import { read, workflow } from './core.mjs';

const catalog = read('skills/inventory.json');
const manualJakub = new Set(['break', 'state-machine', 'upskill', 'interface-review', 'explain-interface', 'variant', 'afk']);
export const inventory = Object.entries(catalog.groups).flatMap(([group, rows]) =>
  rows.map(([id, kind, status, stageList, intent, acceptance, source]) => {
    const name = group === 'jakub' ? id.slice('jakub.'.length) : null;
    return {id, group, kind, status, stages: stageList.split(' '), intent, acceptance,
      source: name ? `https://github.com/jakubkrehel/skills/blob/main/skills/${name}/SKILL.md` : source ?? null,
      userInvoked: manualJakub.has(name)};
  }));
export const intents = new Set(inventory.map(item => item.intent));

export function auditInventory() {
  const statuses = new Set(['candidate', 'needs-source', 'blocked', 'partial', 'documented']);
  if (new Set(inventory.map(item => item.id)).size !== inventory.length ||
    inventory.some(item => !item.id || !item.acceptance || !item.intent || !statuses.has(item.status) ||
      !item.stages.every(stage => Object.hasOwn(workflow.stages, stage)))) {
    throw new Error('Invalid inventory IDs, statuses or workflow triggers');
  }
  return {schemaVersion: catalog.schemaVersion, count: inventory.length, entries: inventory};
}

export function inventoryPlan(item, mode) {
  const excluded = mode === 'fidelity' && item.intent === 'alternatives';
  const disposition = excluded ? 'excluded' : item.status === 'blocked' ? 'blocked' :
    item.kind === 'reference' || item.kind === 'standard' ? 'reference-only' : 'fallback';
  const fallback = disposition === 'fallback' ? `Apply the local checklist for this criterion and record coverage: ${item.acceptance}` : null;
  return {...item, disposition, fallback, version: null,
    loaded: false, execution: 'unverified',
    use: mode === 'fidelity' && ['visual-review', 'layout', 'theme', 'motion', 'copy', 'typography'].includes(item.intent) ?
      'Preserve the accepted reference and log optional changes separately.' : undefined};
}
