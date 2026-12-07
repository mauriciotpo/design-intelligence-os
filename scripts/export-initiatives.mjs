// Exports every initiatives/<id>/brief.md front matter to dist/initiatives.json.
// This file is the contract read by the separate website-timeline app.
import { readdirSync, readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { frontmatter } from './validate.mjs';

export const TRACKS = ['idea', 'discovery', 'delivery', 'released', 'stopped'];
const LIST_FIELDS = new Set(['markets', 'pages']);

export function readInitiatives(root) {
  const dir = join(root, 'initiatives');
  if (!existsSync(dir)) return [];
  return readdirSync(dir, {withFileTypes: true})
    .filter(e => e.isDirectory() && !e.name.startsWith('_') && existsSync(join(dir, e.name, 'brief.md')))
    .map(e => {
      const meta = frontmatter(readFileSync(join(dir, e.name, 'brief.md'), 'utf8')) || {};
      const entry = {folder: e.name};
      for (const [key, value] of Object.entries(meta)) {
        entry[key] = LIST_FIELDS.has(key) ? value.split(',').map(v => v.trim()).filter(Boolean) : (value || null);
      }
      return entry;
    })
    .sort((a, b) => String(a.release).localeCompare(String(b.release)));
}

export function checkInitiatives(root) {
  const errors = [];
  for (const item of readInitiatives(root)) {
    const where = `initiatives/${item.folder}/brief.md`;
    if (item.id !== item.folder) errors.push(`${where}: id must equal the folder name "${item.folder}"`);
    if (!TRACKS.includes(item.track)) errors.push(`${where}: track must be one of ${TRACKS.join(', ')}`);
    if (item.quarter && !/^(FY)?\d{2,4}-Q[1-4]$/.test(item.quarter)) errors.push(`${where}: quarter must look like FY27-Q4`);
    for (const key of ['start', 'decision_date', 'signed_off', 'release']) {
      if (item[key] && !/^\d{4}-\d{2}-\d{2}$/.test(item[key])) errors.push(`${where}: ${key} must be YYYY-MM-DD`);
    }
    if (['delivery', 'released'].includes(item.track) && (!item.flag || !item.release)) errors.push(`${where}: delivery and released initiatives need flag and release (the timeline app depends on them)`);
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const items = readInitiatives(root);
  mkdirSync(join(root, 'dist'), {recursive: true});
  writeFileSync(join(root, 'dist', 'initiatives.json'), JSON.stringify({generated: new Date().toISOString(), initiatives: items}, null, 2) + '\n');
  console.log(`Wrote dist/initiatives.json (${items.length} initiatives)`);
}
