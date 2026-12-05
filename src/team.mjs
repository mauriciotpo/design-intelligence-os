import { readdirSync, readFileSync } from 'node:fs';
import { hash, read, root, skillLock, workflow } from './core.mjs';
import { inventory, intents, inventoryPlan } from './inventory.mjs';

const groups = {
  product: ['PRODUCT.md'],
  design: ['DESIGN.md', 'sources/v1.json'],
  operating: ['AGENTS.md', 'policies/v1.md', 'workflows/v1.json', 'docs/ONBOARDING.md', 'docs/CHECKPOINT.md', 'docs/PLAYBOOK.md'],
  capabilities: ['skills/registry.json', 'skills/lock.json', 'skills/inventory.json', 'src/inventory.mjs'],
  fixture: ['fixture/project.json', 'fixture/package/package.json', 'fixture/package/index.mjs', 'package-lock.json',
    'src/core.mjs', 'src/browser.mjs', 'src/cli.mjs', 'src/hosts.mjs', 'src/team.mjs', 'src/delivery.mjs', 'src/release-handoff.mjs',
    'src/source-of-truth.mjs', 'src/decisions.mjs', 'src/feature-record.mjs', 'src/leadership.mjs', 'src/leadership-fixture.mjs',
    'preview/leadership/index.html', 'preview/leadership/app.mjs', 'preview/leadership/styles.css', 'preview/leadership/serve.mjs']
};
const revisit = {
  product: 'Reconfirm the brief, business rules, acceptance criteria and KPI with Product.',
  design: 'Recheck source mappings and visual, accessibility and localization evidence.',
  operating: 'Reload instructions and re-evaluate the required checks and approvals.',
  capabilities: 'Reroute the stage and recheck pinned methods and host support.',
  fixture: 'Treat earlier fixture test results as historical and rerun affected checks.'
};

function matchingFiles(directory, base, suffix = '.md') {
  let entries;
  try { entries = readdirSync(new URL(directory || './', base), {withFileTypes: true}); }
  catch (error) { if (error.code === 'ENOENT') return []; throw error; }
  return entries.flatMap(entry => {
    const path = directory + entry.name;
    if (directory && entry.isDirectory()) return matchingFiles(path + '/', base, suffix);
    return entry.isFile() && path.endsWith(suffix) ? [path] : [];
  }).sort();
}

export function teamContext(previous, project, base = root) {
  if (previous !== undefined && (previous?.schemaVersion !== 1 || !previous.inputs ||
      typeof previous.inputs !== 'object' || Array.isArray(previous.inputs) ||
      !Object.values(previous.inputs).every(value => /^[a-f0-9]{64}$/.test(value)))) {
    throw new Error('Expected a context snapshot created by this command');
  }
  const inputs = {}, changed = [];
  const known = new Set(Object.values(groups).flat());
  const extra = ['', 'docs/', 'features/', 'releases/'].flatMap(directory => matchingFiles(directory, base))
    .filter(file => !known.has(file));
  const snapshots = matchingFiles('source-of-truth/', base, '.json');
  for (const [area, files] of Object.entries(groups)) {
    const additional = area === 'operating' ? extra : area === 'design' ? snapshots : [];
    for (const file of [...files, ...additional]) {
      try { inputs[file] = hash(readFileSync(new URL(file, base))); }
      catch (error) { if (error.code === 'ENOENT') continue; throw error; }
      if (previous && previous.inputs[file] !== inputs[file]) changed.push({file, revisit: revisit[area]});
    }
  }
  if (project) inputs['project-state'] = hash(JSON.stringify(project));
  if (previous) {
    if (inputs['project-state'] && previous.inputs['project-state'] !== inputs['project-state']) {
      changed.push({file: 'project-state', revisit: 'Check the project revision, fixture decisions and review records.'});
    }
    for (const file of Object.keys(previous.inputs).filter(file => !Object.hasOwn(inputs, file))) {
      changed.push({file, revisit: 'An input disappeared. Recover or validate its replacement before accepting prior evidence.'});
    }
  }
  return {schemaVersion: 1, status: previous ? changed.length ? 'changed' : 'unchanged' : 'initial', inputs, changed};
}

export function teamRoute(stage, mode = 'fidelity', requested = []) {
  if (!Object.hasOwn(workflow.stages, stage)) throw new Error(`Choose ${Object.keys(workflow.stages).join(', ')}`);
  if (!workflow.modes.includes(mode)) throw new Error('Choose fidelity or explore');
  if (requested.some(intent => !intents.has(intent))) throw new Error('Unknown intent. Run inventory to list supported intents.');
  const stageItems = inventory.filter(item => item.stages.includes(stage));
  const unsupported = requested.filter(intent => !stageItems.some(item => item.intent === intent));
  if (unsupported.length) throw new Error(`Intent not supported in ${stage}: ${unsupported.join(', ')}`);
  const capabilities = read('skills/registry.json').capabilities;
  const planned = stageItems.filter(item => requested.includes(item.intent));
  const plan = Object.entries(capabilities).filter(([id, capability]) => id !== 'jakub' && capability.stages.includes(stage) &&
    (!requested.length || !capability.kind.startsWith('external-') || planned.some(item => item.id === id))).map(([id, capability]) => {
    const {stages, ...entry} = capability;
    const disposition = mode === 'fidelity' && entry.fidelity === 'exclude' ? 'excluded' :
      entry.kind.startsWith('external-') ? 'fallback' : 'planned';
    const use = mode === 'fidelity' && entry.fidelity === 'audit-only' ? 'Compare to reference; log optional changes separately.' : undefined;
    const detail = planned.find(item => item.id === id);
    return {id, ...entry, intent: detail?.intent, acceptance: detail?.acceptance, disposition, use,
      version: skillLock[entry.method] ?? null, loaded: false, execution: 'unverified'};
  });
  plan.push(...planned.filter(item => !plan.some(entry => entry.id === item.id)).map(item => inventoryPlan(item, mode)));
  return {stage, mode, intents: [...new Set(requested)], goal: workflow.stages[stage], plan};
}
