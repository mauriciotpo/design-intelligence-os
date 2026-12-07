// Builds dist/bca-design: ONE self-contained skill that carries the router, every
// playbook and skill as reference files, and the whole knowledge base.
// Use it where plugins are not available: claude.ai (upload the zip in Customize > Skills),
// Codex, Cursor and other Agent Skills tools.
// Run: npm run bundle
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist', 'bca-design');
const kb = join(out, 'kb');

export function bundleSkill(routerText, commit) {
  const match = routerText.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error('skills/bca-design/SKILL.md has no frontmatter');
  const body = match[2]
    .replace(/^\*\*Knowledge root\*\*:.*$/m,
      '**Knowledge root**: the `kb/` folder next to this file. It holds AGENTS.md, PRODUCT.md, DESIGN.md, TOOLKIT.md, `context/`, and every playbook and skill in `kb/skills/<name>/SKILL.md`. **Read the chosen one fully before acting**, and resolve every path it mentions from `kb/`.');
  return `---\n${match[1]}\n---\n${body.trimEnd()}\n\n## Bundle notes\n- Built from design-intelligence-os at commit \`${commit}\`. Newer versions are on the team repository.\n- Subagents are not available everywhere. In claude.ai chat, run every parallel step in sequence instead. The result must be the same.\n- Agent roles used by the playbooks (design-critic, accessibility-auditor, benchmark-researcher, handoff-builder, qa-inspector) are described in \`kb/agents/\`. Follow those descriptions when you play a role yourself.\n`;
}

function build() {
  rmSync(join(root, 'dist'), {recursive: true, force: true});
  mkdirSync(kb, {recursive: true});
  for (const item of ['AGENTS.md', 'PRODUCT.md', 'DESIGN.md', 'TOOLKIT.md', 'context', 'skills', 'agents', 'releases']) {
    cpSync(join(root, item), join(kb, item), {recursive: true, filter: src => !src.includes(join('context', 'inbox', 'processed'))});
  }
  rmSync(join(kb, 'skills', 'bca-design'), {recursive: true, force: true});
  let commit = 'unknown';
  try { commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {cwd: root, encoding: 'utf8'}).trim(); } catch {}
  writeFileSync(join(out, 'SKILL.md'), bundleSkill(readFileSync(join(root, 'skills/bca-design/SKILL.md'), 'utf8'), commit));
  let zipped = false;
  try {
    execFileSync('zip', ['-qr', 'bca-design.zip', 'bca-design'], {cwd: join(root, 'dist')});
    zipped = existsSync(join(root, 'dist', 'bca-design.zip'));
  } catch {}
  console.log(`Built dist/bca-design (commit ${commit})${zipped ? ' and dist/bca-design.zip' : '. Install "zip" to also produce dist/bca-design.zip'}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) build();
