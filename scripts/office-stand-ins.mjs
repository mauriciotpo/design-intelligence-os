#!/usr/bin/env node
// Builds the virtual office's stand-ins: one desk piece per team member that shows them sitting
// at their PC while the seat is free, and turns into a plain PC the moment a real agent sits
// down. Pixel Agents (MIT) loads them as an asset pack: office/stand-ins.
//
//   node scripts/office-stand-ins.mjs sprite <member-id> <preview.png>
//       Cut the member's front-facing sprite (16x32) out of a character preview, as the Pixel
//       Office MCP's list_characters returns it, into office/sprites/<member-id>.png.
//   node scripts/office-stand-ins.mjs build
//       Rebuild office/stand-ins from office/sprites and the PC art of the installed Pixel Agents.
//
// Geometry: the piece stands on the desk (surface) at the PC's place and is 5 tiles tall; the
// lowest tile is the PC's, the four above are background rows that reach over the chair, where
// the stand-in sits. Pixel Agents draws a seated character 6 px below the seat tile's centre.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { blank, decode, encode, framefromPreview, paste } from './office/png.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SPRITES = join(ROOT, 'office', 'sprites');
const PACK = join(ROOT, 'office', 'stand-ins');
const TILE = 16, ROWS = 5, SEAT_ROW = 2, SIT_DROP = 6;

export const pieceId = member => `BCA_DESK_${member.id.toUpperCase()}`;

export function manifestFor(member) {
  const id = pieceId(member);
  const asset = (suffix, file, state) => ({
    type: 'asset', id: `${id}_${suffix}`, file, width: TILE, height: TILE * ROWS,
    footprintW: 1, footprintH: ROWS, ...(state ? { state } : {}),
  });
  return {
    id, name: `${member.name}'s desk`, category: 'electronics',
    type: 'group', groupType: 'state', orientation: 'back',
    canPlaceOnWalls: false, canPlaceOnSurfaces: true, backgroundTiles: ROWS - 1,
    interactive: {
      agentUse: 'workstation',
      label: { name: `${member.name}'s desk`, lines: [
        { when: 'agentSeated', text: '{agent} works here' },
        { when: 'free', text: `${member.name} (${member.role}) is waiting for work` },
      ] },
      states: [{ state: 'taken', when: ['agentSeated'] }],
    },
    // Every picture needs a named state: Pixel Agents swaps only from a piece that has one.
    members: [asset('FREE', 'free.png', 'off'), asset('TAKEN', 'taken.png', 'taken')],
  };
}

// The stand-in sits on the seat row: sprite bottom at the seat tile's centre plus the sit drop.
export function standInImage(sprite, pcBack) {
  const img = blank(TILE, TILE * ROWS);
  paste(img, sprite, 0, SEAT_ROW * TILE + TILE / 2 + SIT_DROP - sprite.height);
  return paste(img, pcBack, 0, (ROWS - 2) * TILE);
}
export const takenImage = pcBack => paste(blank(TILE, TILE * ROWS), pcBack, 0, (ROWS - 2) * TILE);

function pixelAgentsAssets() {
  const root = execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim();
  const dir = join(root, 'pixel-agents', 'dist', 'assets', 'furniture');
  if (!existsSync(dir)) throw new Error('Pixel Agents is not installed (npm i -g pixel-agents)');
  return dir;
}

function build() {
  const { team } = JSON.parse(readFileSync(join(ROOT, 'context/standards/team.json'), 'utf8'));
  const pcBack = decode(readFileSync(join(pixelAgentsAssets(), 'PC', 'PC_BACK.png')));
  const furniture = join(PACK, 'assets', 'furniture');
  rmSync(furniture, { recursive: true, force: true });
  let built = 0;
  for (const member of team) {
    const file = join(SPRITES, `${member.id}.png`);
    if (!existsSync(file)) { console.warn(`No sprite for ${member.name} (${file}); skipped.`); continue; }
    const dir = join(furniture, pieceId(member));
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'manifest.json'), JSON.stringify(manifestFor(member), null, 2) + '\n');
    writeFileSync(join(dir, 'free.png'), encode(standInImage(decode(readFileSync(file)), pcBack)));
    writeFileSync(join(dir, 'taken.png'), encode(takenImage(pcBack)));
    built++;
  }
  console.log(`Stand-ins built: ${built} of ${team.length} in ${PACK}`);
}

if (process.argv[1] && import.meta.url === `file://${process.argv[1]}`) {
  const [cmd, id, preview] = process.argv.slice(2);
  if (cmd === 'sprite' && id && preview) {
    mkdirSync(SPRITES, { recursive: true });
    writeFileSync(join(SPRITES, `${id}.png`), encode(framefromPreview(decode(readFileSync(preview)), 0)));
    console.log(`Sprite saved: office/sprites/${id}.png`);
  } else if (cmd === 'build') build();
  else { console.error('Usage: office-stand-ins.mjs sprite <member-id> <preview.png> | build'); process.exit(1); }
}
