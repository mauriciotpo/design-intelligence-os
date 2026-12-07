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


export const PROPOSAL_STATUSES = ['proposed', 'changes-requested', 'merged', 'rejected'];
export function checkProposals(root) {
  const errors = [];
  const base = join(root, 'source-of-truth', 'proposals');
  if (!existsSync(base)) return errors;
  for (const quarter of readdirSync(base, {withFileTypes: true}).filter(e => e.isDirectory())) {
    for (const name of readdirSync(join(base, quarter.name)).filter(n => n.endsWith('.md') && !n.startsWith('_'))) {
      const where = `source-of-truth/proposals/${quarter.name}/${name}`;
      const meta = frontmatter(readFileSync(join(base, quarter.name, name), 'utf8')) || {};
      if (meta.initiative !== name.slice(0, -3)) errors.push(`${where}: initiative must equal the file name`);
      if (meta.quarter !== quarter.name) errors.push(`${where}: quarter must equal the folder "${quarter.name}"`);
      if (!['ADD', 'UPDATE', 'REMOVE', 'GO LIVE'].includes(meta.change)) errors.push(`${where}: change must be ADD, UPDATE, REMOVE or GO LIVE`);
      if (!PROPOSAL_STATUSES.includes(meta.status)) errors.push(`${where}: status must be one of ${PROPOSAL_STATUSES.join(', ')}`);
      if (['ADD', 'UPDATE'].includes(meta.change) && !/^\d{4}-\d{2}-\d{2}$/.test(meta.signed_off || '')) errors.push(`${where}: ADD/UPDATE need a signed_off date (director sign-off)`);
    }
  }
  return errors;
}

export function readProposals(root) {
  const base = join(root, 'source-of-truth', 'proposals');
  if (!existsSync(base)) return [];
  const out = [];
  for (const quarter of readdirSync(base, {withFileTypes: true}).filter(e => e.isDirectory())) {
    for (const name of readdirSync(join(base, quarter.name)).filter(n => n.endsWith('.md') && !n.startsWith('_'))) {
      out.push({file: `source-of-truth/proposals/${quarter.name}/${name}`, ...(frontmatter(readFileSync(join(base, quarter.name, name), 'utf8')) || {})});
    }
  }
  return out;
}

// The feed read by the separate website-timeline app (see context/standards/timeline-feed.md).
export function buildFeed(root, now = new Date()) {
  const initiatives = readInitiatives(root);
  const proposals = readProposals(root);
  const flags = initiatives
    .filter(i => i.flag && i.track !== 'stopped')
    .map(i => ({flag: i.flag, initiative: i.id, title: i.title, quarter: i.quarter, on_from: i.release, track: i.track, pages: i.pages || []}));
  const attention = [];
  for (const i of initiatives) {
    const open = proposals.some(p => p.initiative === i.id && ['proposed', 'changes-requested'].includes(p.status));
    if (i.signed_off && i.sot !== 'merged' && !open) attention.push({initiative: i.id, reason: 'Signed off but no source-of-truth proposal yet'});
    if (i.track === 'released' && !proposals.some(p => p.initiative === i.id && p.change === 'GO LIVE')) attention.push({initiative: i.id, reason: 'Released but not marked live in the source of truth'});
  }
  for (const p of proposals.filter(p => p.status === 'proposed')) attention.push({initiative: p.initiative, reason: `Source-of-truth proposal waiting for review (${p.change})`, file: p.file});
  return {schema: 1, generated: now.toISOString(), initiatives, flags, proposals, attention};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const feed = buildFeed(root);
  mkdirSync(join(root, 'dist'), {recursive: true});
  writeFileSync(join(root, 'dist', 'initiatives.json'), JSON.stringify({generated: feed.generated, initiatives: feed.initiatives}, null, 2) + '\n');
  writeFileSync(join(root, 'dist', 'timeline-feed.json'), JSON.stringify(feed, null, 2) + '\n');
  console.log(`Wrote dist/timeline-feed.json: ${feed.initiatives.length} initiatives, ${feed.flags.length} flags, ${feed.proposals.length} proposals, ${feed.attention.length} needing attention`);
  for (const item of feed.attention) console.log(`  ! ${item.initiative}: ${item.reason}`);
}
