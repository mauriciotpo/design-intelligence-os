import test from 'node:test';
import assert from 'node:assert/strict';
import { estimate, format, maskEuro, parseEuro, profitRange } from '../features/profit-estimator/prototype/estimate.mjs';
import { copy, fixture, render } from '../features/profit-estimator/prototype/page.mjs';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from '../scripts/prototypes.mjs';

test('profit estimator reproduces the Figma example with BCA transport', () => {
  const result = estimate(fixture);
  assert.deepEqual(result.lines.map(line => line.amount), [11650, 3250, 150, 220, 1200]);
  assert.equal(format.headline(result.total), '€16.470');
  assert.equal(profitRange(result.profit), '€3.5k ~ €5.5k');
});

test('own transport replaces BCA transport and moves the profit range', () => {
  const result = estimate(fixture, {transport: 'own', ownTransport: 900});
  assert.equal(result.lines.at(-1).label, 'Your transport cost');
  assert.equal(format.headline(result.total), '€16.170');
  assert.equal(profitRange(result.profit), '€3.8k ~ €5.8k');
});

test('a loss shows as a negative range', () => {
  const result = estimate({...fixture, resale: {low: 15000, high: 17000}});
  assert.equal(profitRange(result.profit), '−€1.5k ~ €0.5k');
});

test('estimates reject unknown countries, bad transport and an inconsistent bid', () => {
  assert.throws(() => estimate(fixture, {country: 'XX'}), /delivery country XX/);
  assert.throws(() => estimate(fixture, {transport: 'own', ownTransport: -1}), /zero or more/);
  assert.throws(() => estimate({...fixture, lot: {...fixture.lot, vat: 1}}), /add up to the current bid/);
});

test('entered amounts accept common separators and reject everything else', () => {
  for (const text of ['60000', '60,000', '60.000', '€ 60 000', '€60,000']) assert.equal(parseEuro(text), 60000, text);
  for (const text of ['', 'abc', '0', '-5', '60,00', '1.5', undefined]) assert.equal(parseEuro(text), null, String(text));
});

test('formatters reproduce each number style in the reference', () => {
  assert.equal(format.amount(11650), '€11,650.00');
  assert.equal(format.entered(60000), '€60.000');
  assert.equal(format.headline(14900), '€14.900');
});

test('the page uses the approved copy and labelled controls', () => {
  const html = render();
  for (const text of [copy.question, copy.maximumHelp, copy.submit, copy.totalTip, copy.profitTip, copy.customise, copy.storage]) {
    assert.ok(html.includes(text), text);
  }
  assert.match(html, /<label for="pe-max">Maximum you would pay<\/label>/);
  assert.match(html, /role="switch" id="pe-transport" aria-checked="true"/);
  assert.match(html, /aria-controls="pe-panel"/);
  assert.doesNotMatch(html, /export /);
});

test('the value mask keeps digits only, groups thousands and adds the euro prefix', () => {
  assert.deepEqual(maskEuro('60000', 5), {text: '€60.000', caret: 7, value: 60000});
  assert.equal(maskEuro('6a0b,0 0x0', 10).text, '€60.000');
  assert.equal(maskEuro('€0012', 5).text, '€12');
  assert.equal(maskEuro('1234567890123', 13).text, '€123.456.789');
  assert.deepEqual(maskEuro('abc', 3), {text: '', caret: 0, value: null});
  assert.equal(maskEuro('€6.000', 2).caret, 2, 'caret stays after the first digit');
});

test('the prototype is the full VDP with the estimator after the bid card', () => {
  const html = render();
  for (const section of ['class="site-header"', 'class="gallery"', 'class="card details"', 'Lot location', 'Service history', 'Inspections',
    'Equipments Details', 'class="card bid"', 'class="pe"', 'class="site-footer"']) assert.ok(html.includes(section), section);
  assert.ok(html.indexOf('class="card bid"') < html.indexOf('class="pe"'), 'estimator follows the bid card');
  assert.match(html, /Current Bid<\/span><strong class="price">€14\.900/);
  assert.doesNotMatch(html, /(?:src="|href="|url\()(?:https?:)?\/\//, 'no external requests');
});

test('the static build is self-contained for local serving and Vercel', async () => {
  const out = mkdtempSync(join(tmpdir(), 'pe-build-'));
  try {
    const {features} = await build(out);
    assert.ok(features.includes('profit-estimator'));
    const html = readFileSync(join(out, 'profit-estimator', 'index.html'), 'utf8');
    for (const asset of html.matchAll(/assets\/([\w.-]+)/g)) assert.ok(existsSync(join(out, 'profit-estimator', 'assets', asset[1])), asset[1]);
    assert.match(readFileSync(join(out, 'index.html'), 'utf8'), /href="profit-estimator\/"/);
  } finally { rmSync(out, {recursive: true, force: true}); }
});
