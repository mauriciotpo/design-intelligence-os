// Chrome check for the Profit Estimator prototype. Usage:
//   node features/profit-estimator/prototype/check.mjs [output-folder]
// Builds the prototype site, serves it locally and runs the normal journey and boundaries on the full
// VDP at desktop 1440 and mobile 375 with keyboard input. Saves a full-page PNG per key state and a
// card PNG per detail state, and prints a JSON summary. Exit code 1 means a check failed.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { chromePath } from '../../../src/browser.mjs';
import { build, serve } from '../../../scripts/prototypes.mjs';

const out = resolve(process.argv[2] ?? join(tmpdir(), 'profit-estimator-check'));
mkdirSync(out, {recursive: true});
const scenarios = [
  {id: 'desktop', width: 1440, height: 1000, mobile: false},
  {id: 'mobile', width: 375, height: 812, mobile: true}
];

const site = mkdtempSync(join(tmpdir(), 'pe-site-'));
await build(site);
const server = await serve(site, 0);
const url = `http://127.0.0.1:${server.address().port}/profit-estimator/`;
const profile = mkdtempSync(join(tmpdir(), 'pe-chrome-'));
const chrome = spawn(chromePath, ['--headless', '--remote-debugging-pipe', '--no-first-run', '--no-default-browser-check',
  '--disable-background-networking', '--disable-sync', '--no-proxy-server',
  `--user-data-dir=${profile}`, 'about:blank'], {stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe']});
const closed = once(chrome, 'close').catch(() => []);
const pending = new Map();
let sequence = 0, buffer = '';
chrome.stdio[4].setEncoding('utf8').on('data', chunk => {
  buffer += chunk;
  const messages = buffer.split('\0');
  buffer = messages.pop();
  for (const message of messages) {
    const {id, result, error} = JSON.parse(message);
    const waiter = pending.get(id);
    pending.delete(id);
    if (error) waiter?.reject(new Error(error.message)); else waiter?.resolve(result);
  }
});
chrome.on('error', error => { for (const waiter of pending.values()) waiter.reject(error); });
const send = (method, params = {}, sessionId) => new Promise((resolvePromise, reject) => {
  const id = ++sequence;
  const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Chrome timed out at ${method}`)); }, 10000);
  pending.set(id, {resolve: value => { clearTimeout(timer); resolvePromise(value); }, reject: error => { clearTimeout(timer); reject(error); }});
  chrome.stdio[3].write(JSON.stringify({id, method, params, sessionId}) + '\0');
});

const results = [];
let failed = false;
try {
  const {product} = await send('Browser.getVersion');
  for (const scenario of scenarios) {
    const checks = [];
    const {targetId} = await send('Target.createTarget', {url: 'about:blank'});
    const {sessionId} = await send('Target.attachToTarget', {targetId, flatten: true});
    const page = (method, params) => send(method, params, sessionId);
    const evaluate = async expression => {
      const result = await page('Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true});
      if (result.exceptionDetails) throw new Error(`Evaluation failed: ${result.exceptionDetails.exception?.description ?? expression}`);
      return result.result.value;
    };
    const check = async (name, expression, expected) => {
      const actual = await evaluate(expression);
      try { assert.deepEqual(actual, expected); checks.push({name, status: 'passed'}); }
      catch { checks.push({name, status: 'failed', expected, actual}); failed = true; }
    };
    const key = async (value, code) => {
      for (const type of ['keyDown', 'keyUp']) {
        await page('Input.dispatchKeyEvent', {type, key: value, code: value === ' ' ? 'Space' : value, windowsVirtualKeyCode: code,
          ...(type === 'keyDown' && value === 'Enter' ? {text: '\r', unmodifiedText: '\r'} : {}),
          ...(type === 'keyDown' && value === ' ' ? {text: ' ', unmodifiedText: ' '} : {}),
          ...(type === 'keyDown' && value === 'Backspace' ? {commands: ['deleteBackward']} : {})});
      }
    };
    const tabTo = async (id, limit = 250) => {
      for (let step = 0; step < limit; step += 1) {
        await key('Tab', 9);
        if (await evaluate(`document.activeElement?.id === ${JSON.stringify(id)}`)) return;
      }
      throw new Error(`Keyboard focus never reached #${id}`);
    };
    const shots = {};
    const capture = async (state, scope = 'card') => {
      const clip = await evaluate(scope === 'page' ? `({x: 0, y: 0, width: innerWidth, height: document.documentElement.scrollHeight, scale: 1})` :
        `(() => { const r = document.querySelector('.pe').getBoundingClientRect();
          return {x: Math.max(0, r.x - 12), y: Math.max(0, r.y + scrollY - 12), width: Math.min(innerWidth, r.width + 24), height: r.height + 24, scale: 1}; })()`);
      const {data} = await page('Page.captureScreenshot', {format: 'png', captureBeyondViewport: true, clip});
      const image = Buffer.from(data, 'base64');
      writeFileSync(join(out, `${scenario.id}-${state}.png`), image);
      shots[state] = createHash('sha256').update(image).digest('hex');
    };
    const fits = `document.documentElement.scrollWidth <= innerWidth
      && [...document.querySelectorAll('.pe *')].filter(el => el.getClientRects().length && !el.closest('[role=tooltip]'))
        .every(el => { const b = el.getBoundingClientRect(); return b.left >= -0.5 && b.right <= innerWidth + 0.5; })
      && [...document.querySelectorAll('.tile')].filter(el => el.getClientRects().length).every(tile => {
        const box = tile.getBoundingClientRect(), value = tile.querySelector('output');
        return value.scrollWidth <= value.clientWidth && value.getBoundingClientRect().right <= box.right - 4; })`;
    const type = async text => { for (const character of text) await page('Input.insertText', {text: character}); };

    await page('Emulation.setDeviceMetricsOverride', {width: scenario.width, height: scenario.height, deviceScaleFactor: 1, mobile: scenario.mobile});
    await page('Page.enable');
    await page('Page.navigate', {url});
    await evaluate(`new Promise(done => { const ready = () => document.fonts.ready.then(() => done(true)); document.readyState === 'complete' ? ready() : addEventListener('load', ready); })`);

    await check('page: full VDP sections are present', `['.site-header', '.gallery', '.details', '.bid', '.pe', '.site-footer'].every(s => document.querySelector(s))
      && document.querySelectorAll('.card').length >= 6`, true);
    await check('page: images and fonts loaded', `[...document.images].every(img => img.complete && img.naturalWidth > 0) && document.fonts.check('700 16px Roboto')`, true);
    await check('page: estimator follows the bid card', `(() => { const bid = document.querySelector('.bid').getBoundingClientRect(), pe = document.querySelector('.pe').getBoundingClientRect();
      return pe.top >= bid.bottom - 1; })()`, true);
    await check('initial: results hidden until a maximum is entered', `document.getElementById('pe-results').hidden`, true);
    await check('initial: field is labelled and described', `document.getElementById('pe-max').labels[0].textContent + '|' +
      document.getElementById('pe-max').getAttribute('aria-describedby')`, 'Maximum you would pay|pe-question pe-help pe-max-error');
    await check('initial: fits the viewport', fits, true);
    await capture('1-enter-maximum', 'page');

    await tabTo('pe-max');
    await check('keyboard: field shows a focus ring', `getComputedStyle(document.activeElement).outlineStyle !== 'none'`, true);
    await key('Enter', 13);
    await check('empty: nothing is calculated', `document.getElementById('pe-results').hidden`, true);
    await check('empty: error is shown and the field is invalid', `[document.getElementById('pe-max-error').textContent,
      document.getElementById('pe-max').getAttribute('aria-invalid'), document.activeElement.id]`,
      ['Enter the most you would pay to see an estimate.', 'true', 'pe-max']);
    await capture('1b-empty-error');
    await type('6a0b,0 0x0');
    await check('mask: letters are ignored and thousands are grouped with €', `document.getElementById('pe-max').value`, '€60.000');
    await check('mask: error clears while typing', `document.getElementById('pe-max').getAttribute('aria-invalid')`, null);
    await key('Backspace', 8);
    await check('mask: deleting a digit regroups', `document.getElementById('pe-max').value`, '€6.000');
    await type('0');
    await capture('1c-masked-input');
    await key('Enter', 13);
    await check('results: total and profit match the fixture', `[document.getElementById('pe-total').textContent,
      document.getElementById('pe-profit').textContent]`, ['€16.470', '€3.5k ~ €5.5k']);
    await check('results: focus moves to the card heading', `document.activeElement.id`, 'pe-title');
    await check('results: outcome is announced', `document.getElementById('pe-status').textContent`,
      'Estimated total cost €16.470. Potential profit €3.5k to €5.5k.');
    await check('results: fits the viewport', fits, true);
    await capture('2-results', 'page');

    await key('Tab', 9);
    await check('tooltip: cost explanation opens on focus', `[document.activeElement.getAttribute('aria-describedby'),
      document.getElementById('pe-total-tip').hidden, document.getElementById('pe-total-tip').textContent]`,
      ['pe-total-tip', false, 'We add applicable fees and your chosen transport cost to the VAT-inclusive bid.']);
    await capture('2b-cost-tooltip');
    await key('Escape', 27);
    await check('tooltip: Escape closes it', `document.getElementById('pe-total-tip').hidden`, true);
    await key('Tab', 9);
    await check('tooltip: profit explanation opens on focus', `document.getElementById('pe-profit-tip').hidden`, false);
    await capture('2c-profit-tooltip');

    await tabTo('pe-customise');
    await key('Enter', 13);
    await check('customise: disclosure expands', `[document.getElementById('pe-customise').getAttribute('aria-expanded'),
      document.getElementById('pe-panel').hidden]`, ['true', false]);
    await check('customise: breakdown with BCA transport', `[...document.querySelectorAll('#pe-lines dt, #pe-lines dd')].map(e => e.textContent)`,
      ['Bid excl. VAT', '€11,650.00', 'VAT', '€3,250.00', 'BCA fee', '€150.00', 'Government fees (example)', '€220.00',
        'BCA transport (example)', '€1,200.00']);
    await check('customise: fits the viewport', fits, true);
    await capture('3-customise-bca-transport');

    await tabTo('pe-transport');
    await key(' ', 32);
    await check('own transport: switch is off and explained', `[document.getElementById('pe-transport').getAttribute('aria-checked'),
      document.getElementById('pe-transport-desc').textContent, document.getElementById('pe-own').hidden]`,
      ['false', 'Enter your own transport cost.', false]);
    await check('own transport: totals use the buyer cost', `[document.getElementById('pe-total').textContent,
      document.getElementById('pe-profit').textContent, document.querySelector('[data-line=transport]').textContent]`,
      ['€16.170', '€3.8k ~ €5.8k', '€900.00']);
    await check('own transport: fits the viewport', fits, true);
    await capture('3b-customise-own-transport', 'page');

    await tabTo('pe-own-cost');
    await evaluate(`document.getElementById('pe-own-cost').select()`);
    await type('1500');
    await check('own transport: masked as you type', `document.getElementById('pe-own-cost').value`, '€1.500');
    await check('own transport: edits recalculate', `[document.getElementById('pe-total').textContent, document.getElementById('pe-profit').textContent]`,
      ['€16.770', '€3.2k ~ €5.2k']);
    await evaluate(`document.getElementById('pe-own-cost').select()`);
    await key('Backspace', 8);
    await check('own transport: invalid cost is flagged and keeps the last estimate', `[document.getElementById('pe-own-cost').getAttribute('aria-invalid'),
      document.getElementById('pe-own-error').textContent, document.getElementById('pe-total').textContent]`,
      ['true', 'Enter your transport cost in euros.', '€16.770']);
    await type('x');
    await check('own transport: letters stay out of the field', `document.getElementById('pe-own-cost').value`, '');
    await capture('3c-own-transport-error');

    await tabTo('pe-transport');
    await key(' ', 32);
    await check('BCA transport restored', `[document.getElementById('pe-total').textContent, document.getElementById('pe-own').hidden]`, ['€16.470', true]);
    results.push({scenario: scenario.id, width: scenario.width, checks, screenshots: shots});
    await send('Target.closeTarget', {targetId});
  }
  const summary = {engine: `${product}/${process.platform}/${process.arch}`, output: out,
    status: failed ? 'failed' : 'passed', results};
  writeFileSync(join(out, 'report.json'), JSON.stringify(summary, null, 2) + '\n');
  console.log(JSON.stringify(summary, null, 2));
} catch (error) {
  failed = true;
  console.error(error.message);
} finally {
  chrome.kill();
  await closed;
  server.close();
  rmSync(site, {recursive: true, force: true});
  try { rmSync(profile, {recursive: true, force: true, maxRetries: 10, retryDelay: 200}); } catch { /* Chrome may still be flushing its profile */ }
}
process.exitCode = failed ? 1 : 0;
