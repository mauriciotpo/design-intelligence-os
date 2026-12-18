// Generates site/workflow.md (the "Download AI workflow" file) from site/assets/workflow.js.
import { writeFileSync, readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export async function workflowMarkdown() {
  const {lanes, stages, edges, entries, runtime = []} = await import(pathToFileURL(join(root, 'site/assets/workflow.js')).href);
  const title = id => stages.find(s => s.id === id).title;
  const out = ['# BCA design workflow (AI-native, dual-track)', '',
    'Generated from `site/assets/workflow.js`. Describe the moment to your AI; the `bca-design` router picks the playbook. Every playbook ends with a work report.', ''];
  for (const lane of lanes) {
    out.push(`## ${lane.label}`, '');
    for (const s of stages.filter(s => s.lane === lane.id).sort((a, b) => a.col - b.col)) {
      out.push(`### ${s.title}`, '', `${s.purpose}`, '',
        `- **Say**: "${s.say}"`,
        `- **AI does**: ${s.ai}`,
        `- **Skills**: ${s.skills.map(n => '`' + n + '`').join(', ')}${s.agents ? ` · subagents: ${s.agents.join(', ')}` : ''}${s.external ? ` · external: ${s.external.join(', ')}` : ''}`,
        `- **Human decision**: ${s.human}`,
        `- **Deliver**: ${s.deliver}`);
      if (s.advance) out.push(`- **Advance when**: ${s.advance}`);
      if (s.back) out.push(`- **Go back when**: ${s.back}`);
      const next = edges.filter(e => e[0] === s.id).map(([, to, label]) => label ? `${label} → ${title(to)}` : title(to));
      if (next.length) out.push(`- **Next**: ${next.join(' · ')}`);
      out.push('');
    }
  }
  for (const e of entries) out.push(`> Entry point: **${e.label}** → ${title(e.to)}`, '');
  if (runtime.length) {
    out.push('## How it runs on your computer', '');
    runtime.forEach((r, i) => out.push(`${i + 1}. **${r.title}**: ${r.body}`));
    out.push('');
  }
  return out.join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const md = await workflowMarkdown();
  const file = join(root, 'site/workflow.md');
  if (process.argv.includes('--check')) {
    if (readFileSync(file, 'utf8') !== md) { console.error('site/workflow.md is out of date. Run npm run site.'); process.exitCode = 1; }
    else console.log('site/workflow.md is up to date');
  } else { writeFileSync(file, md); console.log('Wrote site/workflow.md'); }
}
