import test from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { registry } from '../src/core.mjs';
import { auditSources, componentStatus } from '../src/sources.mjs';
import { findChrome } from '../src/browser.mjs';

const copy = () => structuredClone(registry);

test('the committed source registry passes the audit and verifies nothing', () => {
  const audit = auditSources();
  assert.equal(audit.status, 'passed', audit.errors.join('\n'));
  assert.equal(audit.counts.verified, 0);
  assert.equal(audit.packageVerified, false);
});

test('a verified mapping without released evidence is rejected', () => {
  const sources = copy();
  sources.supercharge.mappings.Button.status = 'verified';
  const audit = auditSources(sources);
  assert.equal(audit.status, 'failed');
  assert.match(audit.errors.join('\n'), /Button: verified requires a verified package version/);
  assert.match(audit.errors.join('\n'), /Button: verified requires .*export.*verifiedAt.*owner/);
});

test('unknown statuses and design-only mappings without a Figma node are rejected', () => {
  const sources = copy();
  sources.supercharge.mappings.Tooltip.status = 'approved';
  delete sources.supercharge.mappings.Modal.figmaNode;
  const errors = auditSources(sources).errors.join('\n');
  assert.match(errors, /Tooltip: status must be one of/);
  assert.match(errors, /Modal: design-only requires a figmaNode/);
});

test('component lookup reports status, sources and the next action', () => {
  const result = componentStatus(['button', 'Tooltip', 'Page header', 'Carousel', 'Button']);
  assert.deepEqual(result.components.map(component => [component.name, component.status]),
    [['Button', 'unverified'], ['Tooltip', 'design-only'], ['PageHeader', 'design-only'], ['Carousel', 'unmapped']]);
  assert.equal(result.productionReady, false);
  assert.match(result.components[1].action, /contribution proposal/);
  assert.equal(result.components[1].figmaNode, '1052:485');
  assert.throws(() => componentStatus([' ', '']), /Provide comma-separated component names/);
});

test('Chrome detection prefers BCA_CHROME, then installed candidates, then the platform default', () => {
  assert.equal(findChrome('linux', {BCA_CHROME: '/opt/chrome', PATH: '/usr/bin'}, () => false), '/opt/chrome');
  const chromium = join('/usr/bin', 'chromium');
  assert.equal(findChrome('linux', {PATH: '/usr/local/bin:/usr/bin'}, path => path === chromium), chromium);
  assert.equal(findChrome('linux', {PATH: '/usr/bin'}, () => false), 'google-chrome');
  assert.equal(findChrome('darwin', {}, () => false), '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
});
