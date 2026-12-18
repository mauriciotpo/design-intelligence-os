#!/usr/bin/env node
// Sets up each designer's virtual office (Pixel Agents) the same way for everyone:
// - the cast: the BCA team, with the names from context/standards/team.json and the role looks
//   in office/cast.json;
// - the rooms: office/layout.json (Product, Engineering, Design, Lead desk, Lounge), with a desk
//   per person;
// - the stand-ins: office/stand-ins, an asset pack whose desks show their person sitting there
//   until a real agent takes the seat;
// - the BCA folder as a Directory whose agents start as Morgan, at the Lead desk, in auto mode.
// Safe to re-run: keeps the person's own characters, Directories and settings, and replaces the
// office layout only if it is still Pixel Agents' default or the BCA layout this script wrote.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_CAST = ['Byte', 'Nova', 'Pip', 'Echo', 'Dot', 'Volt'];
export const DIRECTORY = 'BCA Design Intelligence';
export const LEAD_AREA = 'Lead desk';

// Hex colour → Pixel Agents' hue (0–360), used to dye a new member's main garment.
export function hue(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (!d) return 0;
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return Math.round((h * 60 + 360) % 360);
}

// For a member with no look in office/cast.json yet: a plain outfit in their team colour, built
// from the office's default wardrobe so every value is valid. Give them a real look in the office
// and save it to office/cast.json (see office/README.md).
const FALLBACK = { body: 'flat', eyeShape: 'plain', under: 'basic', hair: 'short', top: 'long_sleeved_shirt', pants: 'jeans', shoes: 'sneakers' };

export function castFrom(team, looks = []) {
  const byId = new Map(looks.map(l => [l.id, l]));
  return team.map(m => {
    const id = `bca-${m.id}`, look = byId.get(id);
    if (look) return { ...look, id, name: m.name };
    return { id, name: m.name, ...FALLBACK, colors: { top: { h: hue(m.colour), s: 65, b: 0, c: 10, colorize: true } } };
  });
}

export function merge(current, cast) {
  const names = new Set(cast.map(c => c.name));
  const keep = (Array.isArray(current) ? current : []).filter(p => p && !names.has(p.name) && !DEFAULT_CAST.includes(p.name));
  return [...cast, ...keep];
}

// The office's own settings (~/.pixel-agents/config.json): the BCA folder as a Directory whose
// agents start as Morgan (first in the cast) and sit at the Lead desk, launched in auto mode, and
// the stand-ins pack linked. Everything else the person set is kept.
export function officeConfig(current, repoPath, castSize, packPath) {
  const c = current && typeof current === 'object' && !Array.isArray(current) ? { ...current } : {};
  const dirs = Array.isArray(c.directories) ? c.directories : [];
  const mine = dirs.find(d => d && (d.path === repoPath || d.name === DIRECTORY));
  const others = dirs.filter(d => d && d !== mine && d.path !== repoPath && d.name !== DIRECTORY);
  c.directories = [{ ...mine, name: DIRECTORY, path: repoPath, characters: castSize ? [0] : [] }, ...others];
  for (const host of ['standalone', 'vscode']) {
    const s = c[host] && typeof c[host] === 'object' ? { ...c[host] } : {};
    if (!['ask', 'auto', 'skip'].includes(s.permissionMode)) s.permissionMode = 'auto';
    const maps = s.areaMappings && typeof s.areaMappings === 'object' ? { ...s.areaMappings } : {};
    if (!Array.isArray(maps[DIRECTORY]) || !maps[DIRECTORY].length) maps[DIRECTORY] = [LEAD_AREA];
    s.areaMappings = maps;
    c[host] = s;
  }
  if (packPath) {
    // One BCA pack only: drop links to an older copy (the plugin's folder changes with each version).
    const isPack = a => a && typeof a.path === 'string' && (a.path === packPath || /[\\/]office[\\/]stand-ins[\\/]?$/.test(a.path));
    const all = Array.isArray(c.externalAssets) ? c.externalAssets : [];
    const linked = all.find(a => a && a.path === packPath && a.origin === 'linked' && a.kind === 'pack');
    c.externalAssets = [...all.filter(a => !isPack(a)), linked ?? { kind: 'pack', origin: 'linked', path: packPath }];
  }
  return c;
}

export const fingerprint = layout => createHash('sha256').update(JSON.stringify({ ...layout, layoutRevision: 0 })).digest('hex');

// Writes the BCA layout only over a layout nobody changed by hand: none yet, Pixel Agents'
// default, or the one this script wrote last time (its fingerprint is kept beside it).
export function shouldInstallLayout(current, lastWritten, defaults = []) {
  if (!current) return true;
  const now = fingerprint(current);
  return now === lastWritten || defaults.some(d => fingerprint(d) === now);
}

function readJson(file, fallback) {
  if (!existsSync(file)) return fallback;
  try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return undefined; }
}

if (process.argv[1] && import.meta.url === `file://${process.argv[1]}`) {
  const { team } = JSON.parse(readFileSync(join(ROOT, 'context/standards/team.json'), 'utf8'));
  const looks = readJson(join(ROOT, 'office/cast.json'), []) ?? [];
  const dir = join(homedir(), '.pixel-agents');
  mkdirSync(dir, { recursive: true });

  const file = join(dir, 'characters.json');
  const current = readJson(file, []);
  if (current === undefined) console.error('Virtual office: characters.json is not valid JSON; left it untouched.');
  else {
    const next = merge(current, castFrom(team, looks));
    if (JSON.stringify(next) !== JSON.stringify(current)) {
      writeFileSync(file, JSON.stringify(next, null, 2) + '\n');
      console.log(`BCA team cast ready in the virtual office (${team.length} people).`);
    }
  }

  const layoutFile = join(dir, 'layout.json'), markFile = join(dir, '.bca-layout');
  const ours = readJson(join(ROOT, 'office/layout.json'), null);
  const theirs = readJson(layoutFile, null);
  const lastWritten = existsSync(markFile) ? readFileSync(markFile, 'utf8').trim() : '';
  let defaults = [];
  try {
    const { execFileSync } = await import('node:child_process');
    const pa = join(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim(), 'pixel-agents', 'dist', 'assets', 'default-layout-1.json');
    defaults = [readJson(pa, null)].filter(Boolean);
  } catch { /* Pixel Agents not installed through npm: only a missing or BCA layout is replaced */ }
  if (ours && theirs !== undefined && shouldInstallLayout(theirs, lastWritten, defaults)
      && (!theirs || fingerprint(theirs) !== fingerprint(ours))) {
    writeFileSync(layoutFile, JSON.stringify(ours) + '\n');
    writeFileSync(markFile, fingerprint(ours) + '\n');
    console.log('BCA office rooms installed in the virtual office.');
  }

  const cfgFile = join(dir, 'config.json');
  const cfg = readJson(cfgFile, {});
  if (cfg !== undefined) {
    const repoPath = process.env.CLAUDE_PROJECT_DIR || ROOT;
    const nextCfg = officeConfig(cfg, repoPath, team.length, join(ROOT, 'office', 'stand-ins'));
    if (JSON.stringify(nextCfg) !== JSON.stringify(cfg)) writeFileSync(cfgFile, JSON.stringify(nextCfg, null, 2) + '\n');
  }
}
