import { mkdirSync, readFileSync, writeFileSync, renameSync, readdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { resolve as absolutePath } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { root, read, registry, workflow, resolve, validateProject, traceMethods, validateTrace, skillLock, skillRegistry, hash } from './core.mjs';
import { inspectBrowser, compareCaptures } from './browser.mjs';
import { adapters, probe } from './hosts.mjs';
import { teamContext, teamRoute } from './team.mjs';
import { auditInventory } from './inventory.mjs';
import { deliveryPreflight, retrospective } from './delivery.mjs';
import { decisionAlerts } from './decisions.mjs';

const run = process.env.BCA_RUN_DIR ? pathToFileURL(absolutePath(process.env.BCA_RUN_DIR) + '/') : new URL('.run/', root);
const work = name => new URL(name, run);
const load = name => JSON.parse(readFileSync(work(name)));
function loadOptional(name) {
  try { return load(name); } catch (error) { if (error.code !== 'ENOENT') throw error; }
}
const save = (name, value, exclusive = false) => {
  const data = JSON.stringify(value, null, 2) + '\n';
  if (exclusive) {
    writeFileSync(work(name), data, {flag: 'wx'});
    return;
  }
  const temporary = work(`${name}.${randomUUID()}.tmp`);
  writeFileSync(temporary, data);
  renameSync(temporary, work(name));
};

function identity(project) {
  const {reviews, ...candidate} = project;
  const inputs = ['src/core.mjs', 'src/browser.mjs', 'src/cli.mjs', 'src/team.mjs', 'src/inventory.mjs', 'src/delivery.mjs',
    'skills/inventory.json', 'fixture/package/index.mjs', 'package-lock.json',
    'fixture/package/package.json', 'AGENTS.md', 'PRODUCT.md', 'DESIGN.md', 'sources/v1.json', 'policies/v1.md', 'workflows/v1.json', 'skills/lock.json', 'skills/registry.json'];
  return hash(JSON.stringify([candidate, ...inputs.map(path => hash(readFileSync(new URL(path, root)))),
    hash(readFileSync(new URL(import.meta.resolve('@fixture/design-system'))))]));
}

function record(gates, trace, build, id, status, evidence) {
  gates[id] = {status, evidence};
  const method = traceMethods[id];
  if (method) trace.push({gate: id, build, method, version: skillLock[method], reason: skillRegistry[method]?.reason, status, evidence});
}

const contextIdentity = project => hash(JSON.stringify(teamContext(undefined, project).inputs));
const routeIntents = value => value ? value.split(',').map(intent => intent.trim()) : [];
const intakeIdentity = intake => intake ? hash(JSON.stringify(intake)) : null;

function currentRun() {
  const project = load('project.json');
  const report = load('report.json');
  if (report.contextState !== contextIdentity(project) || report.build !== identity(project) ||
      report.intakeState !== intakeIdentity(loadOptional('intake.json'))) {
    throw new Error('Report is stale. Rerun check on the current project and intake.');
  }
  validateTrace(report.gates, report.trace, report.build);
  return report;
}

const localEvidence = {resolver: ['source-access', 'reuse'], contract: ['documentation'], chrome: ['browser', 'visual'], review: ['review']};

async function check(project, browserRequested) {
  const build = identity(project);
  const gates = Object.fromEntries(workflow.routes.bootstrap.map(id => [id, {status: 'untested', evidence: 'Prerequisite or execution missing'}]));
  const trace = [];
  const captures = {};
  const set = (...args) => record(gates, trace, build, ...args);
  const attempt = (id, operation, evidence) => {
    try { operation(); set(id, 'passed', evidence); }
    catch (error) { set(id, 'failed', error.message); }
  };
  if (project.source !== 'fixture') {
    attempt('source-access', () => resolve(project), 'Verified');
  } else {
    attempt('source-access', () => resolve({...read('fixture/project.json'), packageVersion: project.packageVersion}), 'Local synthetic package and pinned version available');
    if (gates['source-access'].status === 'passed') attempt('reuse', () => resolve(project), 'All component, layout and token slots match package exports and approved roles');
  }
  attempt('documentation', () => validateProject(project), 'Project revision, lineage, knowledge, delivery and business rule records validated');
  if (browserRequested && ['source-access', 'reuse', 'documentation'].every(id => gates[id].status === 'passed')) {
    let browser;
    try {
      browser = await inspectBrowser(project);
      for (const [name, image] of Object.entries(browser.captures)) {
        writeFileSync(work(`${name}.png`), image);
        captures[name] = hash(image);
      }
      set('browser', 'passed', `${browser.engine}: desktop EN + mobile DE, layout bounds, labels, focus, required validation, invalid/retry, acceptance and duplicate`);
    } catch (error) {
      if (!browser) set('browser', error.code === 'ENOENT' ? 'blocked' : 'failed', error.message);
      else set('browser', 'failed', error.message);
    }
    if (gates.browser.status === 'passed') {
      try {
        compareCaptures(load('baseline.json'), browser);
        set('visual', 'passed', 'Four screenshots match the recorded fixture baseline exactly');
      } catch (error) {
        set('visual', error.code === 'ENOENT' ? 'blocked' : 'failed', error.message);
      }
    }
  }
  const reviews = workflow.reviews.map(role => {
    const entries = Array.isArray(project.reviews) ? project.reviews.filter(entry => entry?.role === role && entry.build === build &&
      entry.reviewer && entry.reviewer !== project.owner && entry.evidence && ['passed', 'failed', 'untested'].includes(entry.status)) : [];
    return {role, status: 'untested', ...entries.at(-1), build};
  });
  const passedReviews = reviews.every(review => review.status === 'passed') && new Set(reviews.map(review => review.reviewer)).size === reviews.length;
  set('review', reviews.some(review => review.status === 'failed') ? 'failed' : passedReviews ? 'passed' : 'blocked',
    'Owner-recorded independent UI, UX and fresh QA evidence for this build; see reviews');
  attempt('trace', () => validateTrace(gates, trace, build), 'Run evidence matches all attempted gates and locked method versions');
  const proposals = readdirSync(run).filter(name => /^proposal-.*\.json$/.test(name)).sort().map(load);
  const contextState = contextIdentity(project);
  const intake = loadOptional('intake.json');
  const routing = intake?.build === build && intake?.contextState === contextState ?
    {status: 'matched', build, stage: intake.stage, mode: intake.mode, intents: intake.intents, context: intake.context,
      plan: teamRoute(intake.stage, intake.mode, intake.intents).plan.map(entry => {
        const fallback = workflow.fixtureFallbackEvidence[entry.id];
        return {...entry,
          localGateEvidence: entry.method ? localEvidence[entry.method].map(gate => ({gate, ...gates[gate]})) : [],
          fallbackEvidence: fallback && project.source === 'fixture' ?
            {...fallback, ...gates[fallback.gate], method: 'chrome', version: skillLock.chrome} : null};
      })} : {status: intake ? 'stale' : 'missing'};
  const report = {schemaVersion: 1, build, contextState, intakeState: intakeIdentity(intake),
    source: project.source, projectRevision: project.revision, target: project.truth,
    sourceEvidence: registry[project.source] ?? null, gates, trace, routing, captures, reviews, proposals, release: 'blocked',
    releaseReason: 'Synthetic fixture and no To-Be owner sign-off; SuperCharge integration remains blocked.',
    firstUnfinished: workflow.routes.bootstrap.find(id => gates[id].status !== 'passed') ?? null};
  save('report.json', report);
  console.log(JSON.stringify({build, gates, release: report.release, firstUnfinished: report.firstUnfinished}, null, 2));
  const required = ['source-access', 'reuse', 'documentation', 'trace', ...(browserRequested ? ['browser', 'visual'] : [])];
  process.exitCode = required.every(id => gates[id].status === 'passed') ? 2 : 1;
}

try {
  const [command, argument, rationale, intentList] = process.argv.slice(2);
  mkdirSync(run, {recursive: true});
  if (command === 'bootstrap') {
    if (argument && !['fixture', 'supercharge'].includes(argument)) throw new Error('Choose fixture or supercharge');
    const project = read('fixture/project.json');
    if (argument === 'supercharge') {
      project.source = 'supercharge';
      project.packageVersion = null;
      project.slots = {};
      project.tokens = {};
    }
    save('project.json', project, true);
    console.log(`Created ${fileURLToPath(work('project.json'))}`);
  } else if (command === 'capture') {
    const project = load('project.json');
    const browser = await inspectBrowser(project);
    const images = Object.fromEntries(Object.entries(browser.captures).map(([name, image]) => [name, hash(image)]));
    save('baseline.json', {engine: browser.engine, build: identity(project), images}, true);
    for (const [name, image] of Object.entries(browser.captures)) writeFileSync(work(`baseline-${name}.png`), image, {flag: 'wx'});
    console.log('Captured four fixture baselines');
  } else if (command === 'check') {
    await check(load('project.json'), argument !== '--static');
  } else if (command === 'verify-trace') {
    const report = load('report.json');
    if (report.build !== identity(load('project.json'))) throw new Error('Report build is stale');
    validateTrace(report.gates, report.trace, report.build);
    console.log('Trace verified');
  } else if (command === 'propose') {
    if (!argument?.trim() || !rationale?.trim()) throw new Error('Provide the proposed pattern and rationale');
    const project = load('project.json');
    const id = randomUUID();
    save(`proposal-${id}.json`, {id, pattern: argument, rationale, project: project.truth.experimental, build: identity(project),
      owner: project.owner, status: 'pending', destination: 'DS contribution backlog', alternatives: [], expiry: null,
      acceptanceEvidence: null, approval: null}, true);
    console.log(id);
  } else if (command === 'probe') {
    console.log(JSON.stringify(probe(argument), null, 2));
  } else if (command === 'adapters') {
    adapters();
  } else if (command === 'route') {
    console.log(JSON.stringify(teamRoute(argument, rationale, routeIntents(intentList)), null, 2));
  } else if (command === 'inventory') {
    console.log(JSON.stringify(auditInventory(), null, 2));
  } else if (command === 'precedents') {
    if (!argument) throw new Error('Provide a private brief JSON path.');
    const brief = JSON.parse(readFileSync(argument, 'utf8'));
    const {records} = rationale ? JSON.parse(readFileSync(rationale, 'utf8')) : read('source-of-truth/decisions/catalog.json');
    const alerts = decisionAlerts(records, brief);
    console.log(JSON.stringify({searched: records.length, alerts}, null, 2));
  } else if (command === 'intake') {
    const project = load('project.json');
    const {stage, mode, intents, plan} = teamRoute(argument, rationale, routeIntents(intentList));
    const context = ['PRODUCT.md', 'DESIGN.md'].map(path => ({path, sha256: hash(readFileSync(new URL(path, root)))}));
    const intake = {build: identity(project), contextState: contextIdentity(project), stage, mode, intents, context};
    save('intake.json', intake);
    console.log(JSON.stringify({...intake, plan}, null, 2));
  } else if (command === 'delivery-preflight') {
    if (!argument) throw new Error('Provide a synthetic rehearsal manifest');
    const report = currentRun();
    const result = deliveryPreflight(JSON.parse(readFileSync(argument)), report, id => {
      try { return hash(readFileSync(work(`${id}.png`))); }
      catch (error) { if (error.code !== 'ENOENT') throw error; }
    });
    save('delivery-preflight.json', result);
    console.log(JSON.stringify(result, null, 2));
    process.exitCode = result.preflight === 'passed' ? 2 : 1;
  } else if (command === 'retro') {
    const result = retrospective(currentRun());
    save('retrospective.json', result);
    console.log(JSON.stringify(result, null, 2));
  } else if (command === 'context') {
    const previous = argument === undefined ? undefined : JSON.parse(readFileSync(argument));
    let project, report;
    try { project = load('project.json'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
    try { report = load('report.json'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
    const context = teamContext(previous, project);
    const currentReport = project && report?.contextState === hash(JSON.stringify(context.inputs)) &&
      report.build === identity(project) && report.intakeState === intakeIdentity(loadOptional('intake.json'));
    console.log(JSON.stringify({...context,
      runEvidence: currentReport ? 'current-build' : report ? 'stale' : 'missing',
      firstUnfinished: currentReport ? report.firstUnfinished : project ? 'Run affected checks' : 'Bootstrap the project'
    }, null, 2));
  } else {
    throw new Error('Use bootstrap, capture, check, verify-trace, propose, probe, adapters, route, inventory, precedents, intake, context, delivery-preflight or retro');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
