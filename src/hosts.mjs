import { accessSync, constants, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { root, hash } from './core.mjs';
import { chromePath } from './browser.mjs';

const paths = {
  claude: 'CLAUDE.md',
  cursor: '.cursor/rules/bca.mdc',
  copilot: '.github/copilot-instructions.md'
};
const canonical = () => readFileSync(new URL('AGENTS.md', root), 'utf8');
const expected = host => (host === 'cursor' ? '---\ndescription: BCA delivery instructions\nalwaysApply: true\n---\n' : '') +
  `<!-- Generated from AGENTS.md · ${hash(canonical())} -->\n\n` + canonical();

export function adapters() {
  for (const [host, path] of Object.entries(paths)) {
    const target = fileURLToPath(new URL(path, root));
    mkdirSync(dirname(target), {recursive: true});
    writeFileSync(target, expected(host));
  }
}

function executable(path) {
  try { accessSync(path, constants.X_OK); return true; } catch { return false; }
}

export function probe(host) {
  const surfaces = {chatgpt: 'Manual instruction attachment', codex: 'AGENTS.md', ...paths};
  if (!Object.hasOwn(surfaces, host)) throw new Error('Choose chatgpt, codex, claude, cursor or copilot');
  const path = paths[host];
  let adapter = 'manual';
  if (host === 'codex') adapter = canonical().length ? 'canonical-present' : 'missing';
  if (path) {
    try { adapter = readFileSync(new URL(path, root), 'utf8') === expected(host) ? 'current' : 'stale'; }
    catch { adapter = 'missing'; }
  }
  return {
    host, surface: surfaces[host], adapter,
    localProbe: {node: process.version, chromeExecutable: executable(chromePath)},
    instructionActivation: 'untested', hostShell: 'untested', hostBrowser: 'untested',
    hostDelegation: 'untested', internalSourceAccess: 'blocked',
    next: 'Use a fresh session with a normal design brief. Collect evidence of instruction loading, shell execution, browser checks and independent reviewer IDs separately.'
  };
}
