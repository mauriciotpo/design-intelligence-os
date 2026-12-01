import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const releasePath = /^releases\/[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;
const contextPaths = {Product: 'PRODUCT.md', Design: 'DESIGN.md'};
const headings = ['Released build', 'What changed', 'Verification', 'Shared context', 'Approvals', 'Follow-up'];
const meaningful = text => typeof text === 'string' && Boolean(text.trim()) &&
  !/\b(?:TODO|TBD|REPLACE-ME)\b|<[A-Z][A-Z_ -]+>/.test(text);

function readSections(markdown) {
  const sections = new Map();
  for (const match of markdown.matchAll(/^## ([^\r\n]+)\r?\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)) {
    if (sections.has(match[1])) throw new Error(`Repeated section: ${match[1]}`);
    sections.set(match[1], match[2].trim());
  }
  return sections;
}

export function verifyHandoff(changes, readRelease, releaseName = null) {
  const rewritten = changes.find(({path, status}) =>
    /^source-of-truth\/[a-z0-9-]+\/(?!catalog\.json$)[a-z0-9-]+\.json$/.test(path) && status !== 'A');
  if (rewritten) throw new Error(`${rewritten.path}: published snapshots are immutable. Add a new revision and update the catalog.`);
  const docs = Object.values(contextPaths).filter(path => changes.some(change => change.path === path));
  const invalidPath = changes.find(({path}) => path.startsWith('releases/') && path !== 'releases/README.md' && !releasePath.test(path));
  if (invalidPath) throw new Error(`${invalidPath.path}: use releases/<lowercase-hyphenated-name>.md.`);
  const records = changes.filter(change => releasePath.test(change.path));
  if (!releaseName && !docs.length && !records.length) return {status: 'not-applicable', releases: []};
  if (!records.length) throw new Error('Add a new release handoff under releases/ for a release or shared context update.');
  if (releaseName && !records.some(({path, status}) => status === 'A' && path === `releases/${releaseName}.md`)) {
    throw new Error(`The release branch requires a new releases/${releaseName}.md handoff.`);
  }
  const explained = new Set();
  const releases = records.map(({status, path}) => {
    if (status !== 'A') throw new Error(`${path}: prior handoffs are retained. Add a new corrective record.`);
    const sections = readSections(readRelease(path));
    for (const heading of headings) {
      if (!meaningful(sections.get(heading))) throw new Error(`${path}: complete the "${heading}" section.`);
    }
    if (!/^- Revision: (?:[a-f0-9]{40}|sha256:[a-f0-9]{64})$/m.test(sections.get('Released build')) ||
        !/^- Evidence: \S/m.test(sections.get('Released build'))) {
      throw new Error(`${path}: include an immutable released revision and an evidence reference.`);
    }
    for (const [label, document] of Object.entries(contextPaths)) {
      const matches = [...sections.get('Shared context').matchAll(new RegExp(`^- ${label}: (updated|unchanged) — (.+)$`, 'gm'))];
      if (matches.length !== 1 || !meaningful(matches[0][2])) {
        throw new Error(`${path}: record whether ${document} was updated and explain why.`);
      }
      if (matches[0][1] === 'updated') {
        if (!changes.some(change => change.path === document && ['A', 'M'].includes(change.status))) {
          throw new Error(`${path}: ${document} is marked updated but its change is missing.`);
        }
        explained.add(document);
      }
    }
    return path;
  });
  const unexplained = docs.filter(path => !explained.has(path));
  if (unexplained.length) throw new Error(`Explain shared context changes in a release handoff: ${unexplained.join(', ')}.`);
  return {status: 'passed', releases};
}

const git = (...args) => execFileSync('git', args, {encoding: 'utf8'});

function run(base) {
  if (!base || base.startsWith('-')) throw new Error('Provide the base Git revision, for example origin/main.');
  const baseCommit = git('rev-parse', '--verify', `${base}^{commit}`).trim();
  const entries = git('diff', '--name-status', '-z', '--no-renames', `${baseCommit}...HEAD`, '--').split('\0');
  entries.pop();
  const changes = [];
  for (let index = 0; index < entries.length; index += 2) {
    changes.push({status: entries[index], path: entries[index + 1]});
  }
  const branch = process.env.GITHUB_HEAD_REF || git('branch', '--show-current').trim();
  return verifyHandoff(changes, path => git('show', `HEAD:${path}`), branch.startsWith('release/') ? branch.slice('release/'.length) : null);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    console.log(JSON.stringify(run(process.argv[2]), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
