#!/usr/bin/env node
// Adds BCA's trusted places to the auto-mode classifier in ~/.claude/settings.json.
// The classifier only reads autoMode from user or managed settings, never from a repository,
// so setup.sh runs this once per designer. Safe to re-run: it only adds missing entries
// and keeps "$defaults" (the built-in rules) first.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';

export const BCA_ENVIRONMENT = [
  'Organization: BCA design team. Claude Code is used for product design work: Figma files, research, documentation and small web pages, not production engineering.',
  'Trusted source control: the GitHub repositories mauriciotpo/design-intelligence-os and mauriciotpo/bca-sot-timeline. Pushing branches and opening pull requests there is routine; merging needs the checks to pass.',
  'Trusted design tool: BCA\'s Figma organization. Reading any BCA file and writing to working files and branches is routine. The master files "DA vs. Source of truth" and "Super Charge DS" change only through branches reviewed by the design lead.',
  'Trusted hosting: the Vercel project bca-design-intelligence-os. Preview deployments are routine; promoting to production is a release that the user must ask for.',
  'Sending messages (email, Slack, Monday updates) or posting anything outside BCA is always the user\'s decision, never routine.'
];

export function merge(settings) {
  const s = settings && typeof settings === 'object' ? settings : {};
  s.autoMode = s.autoMode && typeof s.autoMode === 'object' ? s.autoMode : {};
  const env = Array.isArray(s.autoMode.environment) ? s.autoMode.environment : [];
  const out = env.includes('$defaults') ? [...env] : ['$defaults', ...env];
  for (const entry of BCA_ENVIRONMENT) if (!out.includes(entry)) out.push(entry);
  const changed = JSON.stringify(out) !== JSON.stringify(env);
  s.autoMode.environment = out;
  return { settings: s, changed };
}

if (process.argv[1] && import.meta.url === `file://${process.argv[1]}`) {
  const file = join(process.env.CLAUDE_CONFIG_DIR || join(homedir(), '.claude'), 'settings.json');
  let current = {};
  if (existsSync(file)) {
    try { current = JSON.parse(readFileSync(file, 'utf8')); }
    catch { console.error(`   Could not read ${file} (not valid JSON). Left it untouched; add BCA's auto-mode rules by hand or run /auto-mode-setup.`); process.exit(0); }
  }
  const { settings, changed } = merge(current);
  if (!changed) { console.log('   Auto mode already knows BCA\'s trusted places.'); process.exit(0); }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(settings, null, 2) + '\n');
  console.log(`   Added BCA's trusted places to auto mode in ${file} (built-in safety rules kept).`);
}
