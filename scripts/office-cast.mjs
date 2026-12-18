#!/usr/bin/env node
// Gives each designer's virtual office (Pixel Agents) the BCA team as its cast: the same
// names, colours and looks from context/standards/team.json for everyone.
// Safe to re-run: replaces only characters with a team name and the office's default cast,
// and keeps any characters the person made themselves.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_CAST = ['Byte', 'Nova', 'Pip', 'Echo', 'Dot', 'Volt'];

// Hex colour → Pixel Agents' hue (0–360), used to dye each person's main garment.
export function hue(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (!d) return 0;
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return Math.round((h * 60 + 360) % 360);
}

// Built only from pieces of the office's own default wardrobe, so every value is valid.
const LOOKS = [
  { body: 'flat', eyeShape: 'plain', under: 'basic', hair: 'mop', top: 'long_sleeved_shirt', pants: 'shorts', shoes: 'boots', dye: 'top' },
  { body: 'bust', eyeShape: 'lashes', utop: 'basic', under: 'basic', hair: 'long', full: 'dress', dye: 'full' },
  { body: 'flat', eyeShape: 'plain', under: 'basic', hair: 'spiky', top: 'long_sleeved_shirt', pants: 'shorts', shoes: 'boots', dye: 'top' },
  { body: 'bust', eyeShape: 'plain', utop: 'basic', under: 'basic', hair: 'parted', top: 'long_sleeved_shirt', pants: 'shorts', dye: 'top' },
  { body: 'flat', eyeShape: 'plain', under: 'basic', hair: 'mop', full: 'business_suit', shoes: 'boots', dye: 'full' },
];

export function castFrom(team) {
  return team.map((m, i) => {
    const { dye, ...look } = LOOKS[i % LOOKS.length];
    return {
      id: `bca-${m.id}`, name: m.name, ...look,
      colors: {
        [dye]: { h: hue(m.colour), s: 65, b: 0, c: 10, colorize: true },
        hair: { h: (i * 47) % 360, s: 35, b: -30, c: 0, colorize: true },
      },
    };
  });
}

export function merge(current, cast) {
  const names = new Set(cast.map(c => c.name));
  const keep = (Array.isArray(current) ? current : []).filter(p => p && !names.has(p.name) && !DEFAULT_CAST.includes(p.name));
  return [...cast, ...keep];
}

if (process.argv[1] && import.meta.url === `file://${process.argv[1]}`) {
  const { team } = JSON.parse(readFileSync(join(ROOT, 'context/standards/team.json'), 'utf8'));
  const dir = join(homedir(), '.pixel-agents'), file = join(dir, 'characters.json');
  let current = [];
  if (existsSync(file)) {
    try { current = JSON.parse(readFileSync(file, 'utf8')); }
    catch { console.error('Virtual office: characters.json is not valid JSON; left it untouched.'); process.exit(0); }
  }
  const next = merge(current, castFrom(team));
  if (JSON.stringify(next) === JSON.stringify(current)) process.exit(0);
  mkdirSync(dir, { recursive: true });
  writeFileSync(file, JSON.stringify(next, null, 2) + '\n');
  console.log(`BCA team cast ready in the virtual office (${team.length} people).`);
}
