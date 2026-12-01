import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import * as fixture from '@fixture/design-system';
import metadata from '@fixture/design-system/package.json' with { type: 'json' };

export const root = new URL('../', import.meta.url);
export const read = path => JSON.parse(readFileSync(new URL(path, root)));
export const hash = value => createHash('sha256').update(value).digest('hex');
export const registry = read('sources/v1.json');
export const skillLock = read('skills/lock.json');
export const skillRegistry = read('skills/registry.json').methods;
export const workflow = read('workflows/v1.json');

const slots = {layout: 'CollectionLayout', input: 'RequestCode', action: 'PrimaryAction', feedback: 'StatusRegion'};
const tokens = {gap: 'space.group', fieldGap: 'space.field', ink: 'color.text', canvas: 'color.canvas',
  action: 'color.action', onAction: 'color.on-action', error: 'color.error'};
const exact = (actual, expected) => actual && Object.keys(actual).length === Object.keys(expected).length &&
  Object.entries(expected).every(([key, value]) => actual[key] === value);
const nonempty = value => typeof value === 'string' && value.trim().length > 0;

export function resolve(project) {
  if (project.source !== 'fixture') {
    const source = Object.hasOwn(registry, project.source) ? registry[project.source] : null;
    throw new Error(source?.blocker ?? 'Source unavailable or unsupported');
  }
  if (registry.fixture.access !== 'verified-local' ||
      project.packageVersion !== registry.fixture.version || project.packageVersion !== metadata.version) {
    throw new Error('Fixture package access or version could not be verified');
  }
  if (!exact(project.slots, slots) || !Object.values(slots).every(name => typeof fixture[name] === 'function')) {
    throw new Error('Component or layout mapping is missing, unverified or outside its approved slot');
  }
  if (!exact(project.tokens, tokens) || !Object.values(tokens).every(name => Object.hasOwn(fixture.tokens, name))) {
    throw new Error('Token mapping is missing, unverified or outside its approved role');
  }
  return fixture;
}

export function validateProject(project) {
  const {truth, knowledge, rules} = project;
  if (project.schemaVersion !== 1 || project.policyVersion !== 1 || project.sourceRegistryVersion !== registry.schemaVersion ||
      project.workflowVersion !== workflow.version || !Number.isInteger(project.revision) || project.revision < 1 ||
      !nonempty(project.goal) || !nonempty(project.owner) || !Array.isArray(project.acceptance) ||
      !project.acceptance.length || !project.acceptance.every(nonempty) || !nonempty(truth?.asIs) ||
      truth.parent !== truth.asIs || !nonempty(truth.experimental) || truth.toBe !== null ||
      knowledge?.delivery?.candidate !== truth.experimental || knowledge.delivery.release !== null ||
      !nonempty(knowledge.brief) || !nonempty(knowledge.hypothesis) || !Array.isArray(knowledge.discovery) ||
      !nonempty(knowledge.kpi?.definition) || !nonempty(knowledge.kpi.owner) ||
      !['baseline', 'target', 'window'].every(key => Object.hasOwn(knowledge.kpi, key)) ||
      !/^DEMO-[0-9]+$/.test(rules?.eligibleCode ?? '') || rules.oneRequest !== true) {
    throw new Error('Project state, truth lineage, knowledge or business rule is invalid');
  }
}

export const traceMethods = { 'source-access': 'resolver', reuse: 'resolver', documentation: 'contract',
  browser: 'chrome', visual: 'chrome', review: 'review' };

export function validateTrace(gates, trace, build) {
  const expected = Object.keys(traceMethods).filter(id => gates[id]?.status !== 'untested');
  if (trace.length !== expected.length || !expected.every(id => {
    const method = traceMethods[id];
    const matching = trace.filter(event => event.gate === id);
    return matching.length === 1 && matching.every(event => event.build === build &&
      event.method === method && event.version === skillLock[method] && event.version === skillRegistry[method]?.version &&
      event.reason === skillRegistry[method].reason && event.status === gates[id].status &&
      event.evidence === gates[id].evidence && nonempty(event.evidence));
  })) throw new Error('Execution trace is missing, inconsistent, or uses an unpinned method');
}

const copy = {
  en: ['Request collection', 'Collection code', 'Submit request', 'Request accepted', 'Code not eligible. Check the code on the collection notice.', 'Request accepted. No second request was created.'],
  de: ['Abholung für den ausgewählten Gegenstand beantragen', 'Berechtigungscode für die Abholung eingeben', 'Abholanfrage verbindlich absenden', 'Anfrage angenommen', 'Der eingegebene Code ist nicht berechtigt. Prüfen Sie den Code auf der Abholbenachrichtigung.', 'Anfrage angenommen. Es wurde keine zweite Anfrage erstellt.']
};

export function render(project, locale) {
  validateProject(project);
  const design = resolve(project);
  const [heading, label, action, accepted, rejected, duplicate] = copy[locale];
  const {layout, input, action: actionName, feedback} = project.slots;
  const fields = design[input](label) + design[actionName](action) + design[feedback]();
  const eligibleCode = JSON.stringify(project.rules.eligibleCode);
  const gap = design.tokens[project.tokens.gap];
  const styles = Object.fromEntries(Object.entries(project.tokens).map(([role, token]) => [role, design.tokens[token]]));
  return `<!doctype html><html lang="${locale}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; form-action 'none'">
  <title>${heading}</title><style>
  * { box-sizing: border-box }
  body { margin: 0; padding: ${gap}; font: 16px system-ui; color: ${styles.ink}; background: ${styles.canvas} }
  main { max-width: 36rem; margin-inline: auto; overflow-wrap: anywhere }
  form { display: grid; gap: ${gap}; grid-template-columns: minmax(0, 1fr) }
  .field { display: grid; gap: ${styles.fieldGap}; grid-template-columns: minmax(0, 1fr) }
  input, button { min-width: 0; min-height: 44px; font: inherit }
  button { color: ${styles.onAction}; background: ${styles.action}; border-color: ${styles.action} }
  :focus-visible { outline: 3px solid currentColor; outline-offset: 2px }
  button:focus-visible { outline-color: ${styles.ink} }
  [data-state="rejected"] { color: ${styles.error} }
  </style>${design[layout](heading, fields)}
  <script>
  let submitted = false;
  const input = document.querySelector('#code');
  const status = document.querySelector('[role=status]');
  document.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    const code = input.value.trim();
    if (submitted) status.textContent = ${JSON.stringify(duplicate)};
    else if (code !== ${eligibleCode}) {
      status.dataset.state = 'rejected';
      status.textContent = ${JSON.stringify(rejected)};
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', 'feedback');
      input.focus();
    }
    else {
      submitted = true;
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      status.dataset.state = 'accepted';
      status.textContent = ${JSON.stringify(accepted)};
    }
  });
  </script></html>`;
}
