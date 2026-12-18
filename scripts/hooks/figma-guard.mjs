#!/usr/bin/env node
// PreToolUse hook: blocks Figma tools that can write when they target a master file
// listed in context/standards/protected-figma-files.json. Read-only tools always pass.
// Exit 0 = allow, exit 2 = block (the message on stderr goes back to Claude).
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const READ_ONLY = /^(get_|search_|list_|whoami$|create_session$|create_branch$|download_assets$|send_feedback$)/;

export function protectedKeys(root = ROOT) {
  const cfg = JSON.parse(readFileSync(join(root, 'context/standards/protected-figma-files.json'), 'utf8'));
  return new Map(cfg.files.map(f => [f.key, f.name]));
}

function keysIn(value, out = []) {
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (k === 'fileKey' && typeof v === 'string') out.push(v);
      else keysIn(v, out);
    }
  }
  return out;
}

export function decide(event, keys, env = process.env) {
  const name = String(event.tool_name || '');
  const m = name.match(/^mcp__([^_].*?)__(.+)$/);
  if (!m || !/figma/i.test(m[1])) return { allow: true };
  const tool = m[2];
  if (READ_ONLY.test(tool)) return { allow: true };
  if (env.BCA_ALLOW_MASTER_WRITE === '1') return { allow: true };
  const hit = keysIn(event.tool_input).find(k => keys.has(k));
  if (!hit) return { allow: true };
  return {
    allow: false,
    reason: `Blocked: "${tool}" would change the master file "${keys.get(hit)}". Masters change only through a branch and the design lead's review (context/standards/source-of-truth.md). Create a branch with create_branch and do the work there, or prepare a proposal with the sot-update or ds-contribution skill.`
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  let raw = '';
  process.stdin.on('data', c => (raw += c));
  process.stdin.on('end', () => {
    let event;
    try { event = JSON.parse(raw || '{}'); } catch { process.exit(0); }
    let keys;
    try { keys = protectedKeys(); } catch (e) { process.stderr.write(`figma-guard: cannot read the protected-files list (${e.message}); blocking to be safe.\n`); process.exit(2); }
    const r = decide(event, keys);
    if (!r.allow) { process.stderr.write(r.reason + '\n'); process.exit(2); }
    process.exit(0);
  });
}
