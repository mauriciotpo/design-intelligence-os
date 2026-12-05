import { registry as defaultRegistry } from './core.mjs';

// Mapping statuses follow policies/v1.md. A name match or a documentation observation leaves a
// mapping unverified; only exact released evidence can make it verified.
export const statuses = ['verified', 'unverified', 'design-only'];
const verifiedEvidence = ['story', 'figmaNode', 'export', 'verifiedAt', 'owner'];
const nonempty = value => typeof value === 'string' && value.trim().length > 0;

const actions = {
  verified: 'Reuse the released export and its tokens. Record the package version in the handoff.',
  unverified: 'Documented but not verified. Confirm the released export and version, then compare with the Figma node before production use.',
  'design-only': 'Design-only. Record a contribution proposal before production use; it cannot resolve a package import.',
  unmapped: 'Not in the source registry. Check Figma and Storybook, add a mapping through review, or record a contribution proposal.'
};

export function auditSources(registry = defaultRegistry, source = 'supercharge') {
  const entry = registry[source];
  if (!entry?.mappings || typeof entry.mappings !== 'object') throw new Error(`Source ${source} has no mappings`);
  const packageVerified = entry.package?.exportsVerified === true && nonempty(entry.package?.version);
  const errors = [], warnings = [], counts = Object.fromEntries(statuses.map(status => [status, 0]));
  for (const [name, mapping] of Object.entries(entry.mappings)) {
    if (!statuses.includes(mapping?.status)) {
      errors.push(`${name}: status must be one of ${statuses.join(', ')}`);
      continue;
    }
    counts[mapping.status] += 1;
    if (mapping.status === 'verified') {
      if (!packageVerified) errors.push(`${name}: verified requires a verified package version and exports`);
      const missing = verifiedEvidence.filter(key => !nonempty(mapping[key]));
      if (missing.length) errors.push(`${name}: verified requires ${missing.join(', ')}`);
    }
    if (mapping.status === 'design-only') {
      if (!nonempty(mapping.figmaNode)) errors.push(`${name}: design-only requires a figmaNode`);
      if (nonempty(mapping.story)) warnings.push(`${name}: has a Storybook story; consider unverified instead of design-only`);
    }
    if (mapping.status === 'unverified' && !nonempty(mapping.story)) {
      warnings.push(`${name}: no Storybook story; consider design-only`);
    }
  }
  return {source, access: entry.access, packageVerified, counts, errors, warnings,
    status: errors.length ? 'failed' : 'passed'};
}

const key = name => name.toLowerCase().replace(/[^a-z0-9]/g, '');

export function componentStatus(names, registry = defaultRegistry, source = 'supercharge') {
  const requested = names.map(name => name.trim()).filter(Boolean)
    .filter((name, index, all) => all.findIndex(other => key(other) === key(name)) === index);
  if (!requested.length) throw new Error('Provide comma-separated component names, for example Button,Tooltip,Table');
  const entry = registry[source];
  const mappings = Object.entries(entry?.mappings ?? {});
  const components = requested.map(name => {
    const match = mappings.find(([mapped]) => key(mapped) === key(name));
    if (!match) return {name, status: 'unmapped', action: actions.unmapped};
    const [mapped, mapping] = match;
    const status = statuses.includes(mapping.status) ? mapping.status : 'unmapped';
    return {name: mapped, status, figmaNode: mapping.figmaNode ?? mapping.figmaPage ?? null,
      story: mapping.story ?? null, open: mapping.open ?? [], action: actions[status]};
  });
  const blocked = components.filter(component => component.status !== 'verified').map(component => component.name);
  return {source, access: entry?.access ?? 'unknown', components, productionReady: !blocked.length && entry?.access !== 'blocked',
    blocked};
}
