import { spawn } from 'node:child_process';
import { accessSync, constants } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { once } from 'node:events';
import assert from 'node:assert/strict';
import { render, hash } from './core.mjs';

const chromeCandidates = {
  darwin: ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'],
  linux: ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'],
  win32: ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe']
};

function runnable(path) {
  try { accessSync(path, constants.X_OK); return true; } catch { return false; }
}

// BCA_CHROME wins. Otherwise use the first installed candidate for this platform. When none is
// installed, return the platform default so the browser gate reports a missing executable as blocked.
export function findChrome(platform = process.platform, env = process.env, exists = runnable) {
  if (env.BCA_CHROME) return env.BCA_CHROME;
  const candidates = chromeCandidates[platform] ?? chromeCandidates.darwin;
  const folders = (env.PATH ?? '').split(delimiter).filter(Boolean);
  for (const candidate of candidates) {
    const paths = candidate.includes('/') || candidate.includes('\\') ? [candidate] : folders.map(folder => join(folder, candidate));
    const found = paths.find(path => exists(path));
    if (found) return found;
  }
  return candidates[0];
}

export const chromePath = findChrome();
export const scenarios = [
  {id: 'desktop-en', width: 1280, height: 800, locale: 'en'},
  {id: 'mobile-de', width: 360, height: 740, locale: 'de'}
];

export async function inspectBrowser(project) {
  const profile = await mkdtemp(join(tmpdir(), 'bca-browser-'));
  const chrome = spawn(chromePath, ['--headless', '--remote-debugging-pipe', '--disable-background-networking',
    '--disable-sync', '--no-first-run', '--no-default-browser-check', '--host-resolver-rules=MAP * ~NOTFOUND',
    '--no-proxy-server', `--user-data-dir=${profile}`, 'about:blank'],
  {stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe']});
  const closed = once(chrome, 'close').catch(() => []);
  const pending = new Map();
  let sequence = 0;
  let buffer = '';
  const rejectAll = error => {
    for (const waiter of pending.values()) waiter.reject(error);
    pending.clear();
  };
  chrome.on('error', rejectAll);
  chrome.stdio[3].on('error', rejectAll);
  chrome.on('close', () => rejectAll(new Error('Chrome closed before completing the check')));
  chrome.stdio[4].setEncoding('utf8').on('data', chunk => {
    buffer += chunk;
    const messages = buffer.split('\0');
    buffer = messages.pop();
    for (const message of messages) {
      const {id, result, error} = JSON.parse(message);
      const waiter = pending.get(id);
      pending.delete(id);
      if (error) waiter?.reject(new Error(error.message));
      else waiter?.resolve(result);
    }
  });
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = ++sequence;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`Chrome timed out at ${method}`));
    }, 8000);
    pending.set(id, {
      resolve: value => { clearTimeout(timer); resolve(value); },
      reject: error => { clearTimeout(timer); reject(error); }
    });
    chrome.stdio[3].write(JSON.stringify({id, method, params, sessionId}) + '\0');
  });
  try {
    const {product} = await send('Browser.getVersion');
    const captures = {};
    for (const {id, width, height, locale} of scenarios) {
      const {targetId} = await send('Target.createTarget', {url: 'about:blank'});
      const {sessionId} = await send('Target.attachToTarget', {targetId, flatten: true});
      const page = (method, params) => send(method, params, sessionId);
      const evaluate = async expression => {
        const result = await page('Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true});
        assert.ok(!result.exceptionDetails, 'Browser evaluation failed');
        return result.result.value;
      };
      await page('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: false});
      const html = JSON.stringify(render(project, locale));
      await evaluate(`document.open(); document.write(${html}); document.close(); document.fonts.ready.then(() => true)`);
      assert.equal(await evaluate('document.documentElement.lang'), locale);
      assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth && document.querySelector("main").getBoundingClientRect().width <= 576'), true);
      assert.equal(await evaluate('document.querySelector("label").control === document.querySelector("input") && document.querySelector("label").textContent.length > 0'), true);
      assert.equal(await evaluate('document.querySelector("[role=status]").getAttribute("aria-live")'), 'polite');
      assert.equal(await evaluate('getComputedStyle(document.querySelector("form")).gap'), '16px');
      assert.equal(await evaluate('document.querySelector("button").getBoundingClientRect().height >= 44'), true);
      const capture = async state => {
        const {data} = await page('Page.captureScreenshot', {format: 'png', captureBeyondViewport: false});
        captures[`${id}-${state}`] = Buffer.from(data, 'base64');
      };
      await capture('initial');
      const key = async (value, code) => {
        for (const type of ['keyDown', 'keyUp']) {
          await page('Input.dispatchKeyEvent', {type, key: value, code: value, windowsVirtualKeyCode: code,
            ...(type === 'keyDown' && value === 'Enter' ? {text: '\r', unmodifiedText: '\r'} : {})});
        }
      };
      const fits = () => evaluate(`[...document.querySelectorAll('h1,label,input,button,[role=status]')].every(element => {
        const bounds = element.getBoundingClientRect();
        return bounds.left >= 0 && bounds.right <= innerWidth && bounds.bottom <= innerHeight &&
          element.scrollWidth <= element.clientWidth && element.scrollHeight <= element.clientHeight;
      })`);
      assert.equal(await fits(), true);
      const status = () => evaluate('document.querySelector("[role=status]").textContent');
      await key('Tab', 9);
      assert.equal(await evaluate('document.activeElement.id === "code" && getComputedStyle(document.activeElement).outlineStyle !== "none"'), true);
      await key('Tab', 9);
      assert.equal(await evaluate('document.activeElement.tagName === "BUTTON" && getComputedStyle(document.activeElement).outlineStyle !== "none"'), true);
      await key('Enter', 13);
      assert.equal(await status(), '');
      assert.equal(await evaluate('document.activeElement.id'), 'code');
      await page('Input.insertText', {text: 'INVALID'});
      await key('Tab', 9);
      await key('Enter', 13);
      assert.equal(await status(), locale === 'de' ? 'Der eingegebene Code ist nicht berechtigt. Prüfen Sie den Code auf der Abholbenachrichtigung.' : 'Code not eligible. Check the code on the collection notice.');
      assert.equal(await evaluate('document.activeElement.getAttribute("aria-invalid")'), 'true');
      assert.equal(await fits(), true);
      await evaluate('document.querySelector("input").select()');
      await page('Input.insertText', {text: project.rules.eligibleCode});
      await key('Tab', 9);
      await key('Enter', 13);
      assert.equal(await status(), locale === 'de' ? 'Anfrage angenommen' : 'Request accepted');
      assert.equal(await fits(), true);
      await capture('accepted');
      await key('Enter', 13);
      assert.equal(await status(), locale === 'de' ? 'Anfrage angenommen. Es wurde keine zweite Anfrage erstellt.' : 'Request accepted. No second request was created.');
      assert.equal(await fits(), true);
      await send('Target.closeTarget', {targetId});
    }
    return {engine: `${product}/${process.platform}/${process.arch}`, captures};
  } finally {
    chrome.kill();
    await closed;
    await rm(profile, {recursive: true, force: true});
  }
}

export function compareCaptures(baseline, actual) {
  assert.equal(actual.engine, baseline.engine, 'Browser/platform differs from the baseline');
  assert.deepEqual(Object.keys(actual.captures).sort(), Object.keys(baseline.images).sort(), 'Capture set differs');
  for (const [name, image] of Object.entries(actual.captures)) {
    assert.equal(hash(image), baseline.images[name], `Screenshot changed: ${name}`);
  }
}
