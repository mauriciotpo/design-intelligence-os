// Checks that the design-intelligence repository stays usable by agents and people.
// Run: npm run validate   (no dependencies, Node 22+)
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkInitiatives, checkProposals } from './export-initiatives.mjs';

const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DESIGN_SECTIONS = ['Overview', 'Colors', 'Typography', 'Layout', 'Elevation & Depth', 'Shapes',
  'Motion & Micro-interaction', 'Voice & Content Strategy', 'Components', "Do's and Don'ts"];
const RELEASE_SECTIONS = ['What shipped', 'What we learned', 'Context updated', 'Follow-ups'];
const IGNORED_DIRS = new Set(['.git', 'node_modules', '.claude', '.agents', 'dist']);

export function frontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z_-]+):\s*(.*)$/);
    if (field) fields[field[1]] = field[2].trim();
  }
  return fields;
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, {withFileTypes: true})) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path, out);
    else if (entry.name.endsWith('.md')) out.push(path);
  }
  return out;
}

export function markdownLinks(text) {
  const withoutCode = text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  return [...withoutCode.matchAll(/\]\(([^)\s]+)\)/g)].map(match => match[1]);
}

export function checkSkills(root) {
  const errors = [];
  const skillsDir = join(root, 'skills');
  const names = readdirSync(skillsDir, {withFileTypes: true}).filter(e => e.isDirectory()).map(e => e.name);
  const agents = readFileSync(join(root, 'AGENTS.md'), 'utf8');
  for (const dir of names) {
    const file = join(skillsDir, dir, 'SKILL.md');
    if (!existsSync(file)) { errors.push(`skills/${dir}: missing SKILL.md`); continue; }
    const text = readFileSync(file, 'utf8');
    const meta = frontmatter(text);
    if (!meta) { errors.push(`skills/${dir}/SKILL.md: missing frontmatter`); continue; }
    if (meta.name !== dir) errors.push(`skills/${dir}/SKILL.md: name "${meta.name}" must match folder "${dir}"`);
    if (!SKILL_NAME.test(dir) || dir.length > 64) errors.push(`skills/${dir}: name must be lowercase-hyphenated, at most 64 characters`);
    if (!meta.description) errors.push(`skills/${dir}/SKILL.md: description is required (it decides when the skill triggers)`);
    else if (meta.description.length > 1024) errors.push(`skills/${dir}/SKILL.md: description exceeds 1024 characters`);
    if (text.split('\n').length > 500) errors.push(`skills/${dir}/SKILL.md: over 500 lines; move detail into references/`);
    if (!agents.includes(`\`${dir}\``)) errors.push(`AGENTS.md: the routing table does not mention \`${dir}\``);
    for (const folder of ['.claude/skills', '.agents/skills']) {
      if (!existsSync(join(root, folder, dir, 'SKILL.md'))) errors.push(`${folder}/${dir}: discovery link missing (ln -s ../../skills/${dir} ${folder}/${dir})`);
    }
  }
  return {errors, names};
}

export function checkLinks(root) {
  const errors = [];
  for (const file of walk(root)) {
    for (const link of markdownLinks(readFileSync(file, 'utf8'))) {
      if (/^(https?:|mailto:|#)/.test(link) || link.includes('<')) continue;
      const target = resolve(dirname(file), decodeURIComponent(link.split('#')[0]));
      if (!existsSync(target)) errors.push(`${relative(root, file)}: broken link ${link}`);
    }
  }
  return errors;
}

export function checkDesign(root) {
  const errors = [];
  const text = readFileSync(join(root, 'DESIGN.md'), 'utf8');
  const meta = frontmatter(text);
  if (!meta?.name) errors.push('DESIGN.md: YAML front matter with a name is required');
  if (!/^\s+primary:\s*"#[0-9A-Fa-f]{6}"/m.test(text)) errors.push('DESIGN.md: colors.primary token is required');
  const headings = [...text.matchAll(/^## (.+)$/gm)].map(m => m[1].trim());
  const known = headings.filter(h => DESIGN_SECTIONS.includes(h));
  const order = known.map(h => DESIGN_SECTIONS.indexOf(h));
  if (order.some((value, index) => index && value < order[index - 1])) errors.push(`DESIGN.md: sections must follow the DESIGN.md order (${DESIGN_SECTIONS.join(' → ')})`);
  if (new Set(headings).size !== headings.length) errors.push('DESIGN.md: duplicate section heading');
  return errors;
}

export function checkRecords(root) {
  const errors = [];
  const decisionsDir = join(root, 'context/decisions');
  const index = readFileSync(join(decisionsDir, 'README.md'), 'utf8');
  for (const name of readdirSync(decisionsDir)) {
    if (name === 'README.md' || name.startsWith('_')) continue;
    if (!/^\d{4}-[a-z0-9-]+\.md$/.test(name)) { errors.push(`context/decisions/${name}: use NNNN-short-title.md`); continue; }
    const text = readFileSync(join(decisionsDir, name), 'utf8');
    if (!/^- \*\*Date\*\*: \d{4}-\d{2}-\d{2}/m.test(text) || !/^- \*\*Status\*\*: \S/m.test(text)) errors.push(`context/decisions/${name}: needs Date and Status lines`);
    if (!index.includes(`(${name})`)) errors.push(`context/decisions/README.md: add ${name} to the index`);
  }
  const releasesDir = join(root, 'releases');
  for (const name of readdirSync(releasesDir)) {
    if (name === 'README.md' || name.startsWith('_')) continue;
    const text = readFileSync(join(releasesDir, name), 'utf8');
    for (const section of RELEASE_SECTIONS) {
      if (!new RegExp(`^## ${section}\\s*$`, 'm').test(text)) errors.push(`releases/${name}: missing "## ${section}"`);
    }
  }
  return errors;
}

export function checkPlugin(root) {
  const errors = [];
  try {
    const plugin = JSON.parse(readFileSync(join(root, '.claude-plugin/plugin.json'), 'utf8'));
    const market = JSON.parse(readFileSync(join(root, '.claude-plugin/marketplace.json'), 'utf8'));
    if (!market.plugins?.some(entry => entry.name === plugin.name)) errors.push('.claude-plugin: marketplace entry name must equal plugin.json name');
  } catch (error) {
    errors.push(`.claude-plugin: ${error.message}`);
  }
  return errors;
}

export function gaps(root) {
  const counts = [];
  for (const file of walk(root)) {
    if (file.includes(`${join('skills', '')}`) || file.endsWith('_template.md')) continue;
    const prose = readFileSync(file, 'utf8').replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
    const count = (prose.match(/\bGAP\b/g) || []).length;
    if (count) counts.push([relative(root, file), count]);
  }
  return counts.sort((a, b) => b[1] - a[1]);
}

export function checkAgentsAndHooks(root, skillNames) {
  const errors = [];
  const agentsDir = join(root, 'agents');
  const agentNames = existsSync(agentsDir) ? readdirSync(agentsDir).filter(n => n.endsWith('.md')).map(n => n.slice(0, -3)) : [];
  for (const name of agentNames) {
    const meta = frontmatter(readFileSync(join(agentsDir, `${name}.md`), 'utf8'));
    if (!meta?.name || meta.name !== name) errors.push(`agents/${name}.md: frontmatter name must be "${name}"`);
    if (!meta?.description) errors.push(`agents/${name}.md: description is required`);
    if (!existsSync(join(root, '.claude/agents', `${name}.md`))) errors.push(`.claude/agents/${name}.md: link missing (ln -s ../../agents/${name}.md .claude/agents/)`);
  }
  // Every skill path and agent name mentioned by a skill must exist.
  for (const skill of skillNames) {
    const text = readFileSync(join(root, 'skills', skill, 'SKILL.md'), 'utf8');
    for (const [, ref] of text.matchAll(/`skills\/([a-z0-9-]+)/g)) {
      if (!skillNames.includes(ref)) errors.push(`skills/${skill}/SKILL.md: references missing skill "${ref}"`);
    }
    for (const [, ref] of text.matchAll(/`(design-critic|accessibility-auditor|benchmark-researcher|handoff-builder|qa-inspector)`/g)) {
      if (!agentNames.includes(ref)) errors.push(`skills/${skill}/SKILL.md: references missing agent "${ref}"`);
    }
  }
  // Plugin hooks and project settings hooks must point to scripts that exist.
  for (const file of ['hooks/hooks.json', '.claude/settings.json']) {
    const path = join(root, file);
    if (!existsSync(path)) continue;
    try {
      const hooks = JSON.parse(readFileSync(path, 'utf8')).hooks || {};
      for (const groups of Object.values(hooks)) for (const group of groups) for (const hook of group.hooks) {
        const script = hook.command?.match(/\/((?:hooks|scripts)\/[\w./-]+\.(?:sh|mjs))/)?.[1];
        if (!script) continue;
        const exists = existsSync(join(root, script));
        if (!exists || (script.endsWith('.sh') && file === 'hooks/hooks.json' && !(statSync(join(root, script)).mode & 0o111))) errors.push(`${file}: ${script} must exist${script.endsWith('.sh') ? ' and be executable' : ''}`);
      }
    } catch (error) {
      errors.push(`${file}: ${error.message}`);
    }
  }
  const guardList = join(root, 'context/standards/protected-figma-files.json');
  if (existsSync(guardList)) {
    try {
      const files = JSON.parse(readFileSync(guardList, 'utf8')).files;
      if (!Array.isArray(files) || !files.every(f => /^[0-9a-zA-Z]{22,128}$/.test(f.key) && f.name)) errors.push('context/standards/protected-figma-files.json: every file needs a Figma key and a name');
    } catch (error) {
      errors.push(`context/standards/protected-figma-files.json: ${error.message}`);
    }
  }
  return errors;
}

export function validate(root) {
  const skills = checkSkills(root);
  const errors = [...skills.errors, ...checkLinks(root), ...checkDesign(root), ...checkRecords(root), ...checkPlugin(root), ...checkAgentsAndHooks(root, skills.names), ...checkInitiatives(root), ...checkProposals(root)];
  return {errors, skills: skills.names, gaps: gaps(root)};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const {errors, skills, gaps: open} = validate(root);
  console.log(`Skills: ${skills.length} (${skills.join(', ')})`);
  const total = open.reduce((sum, [, count]) => sum + count, 0);
  console.log(`Knowledge gaps: ${total} GAP lines in ${open.length} files`);
  for (const [file, count] of open) console.log(`  ${String(count).padStart(3)}  ${file}`);
  if (errors.length) {
    console.error(`\n${errors.length} problem(s):`);
    for (const error of errors) console.error(`  ✗ ${error}`);
    process.exitCode = 1;
  } else {
    console.log('\n✓ All checks passed');
  }
}
