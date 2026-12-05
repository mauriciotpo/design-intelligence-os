import { readFileSync } from 'node:fs';
import { format } from './estimate.mjs';

const here = new URL('./', import.meta.url);
export const fixture = JSON.parse(readFileSync(new URL('fixture.json', here)));
// The browser runs the same calculation module as the tests: its exports become plain declarations.
const logic = readFileSync(new URL('estimate.mjs', here), 'utf8').replace(/^export /gm, '');

const escape = text => String(text).replace(/[&<>"]/g, character => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[character]);

// Copy from the approved Figma states (5049:144, 5068:30871, 5068:30889). Error copy is proposed.
export const copy = {
  title: 'Profit estimator',
  question: 'What is the most you would pay for this lot, including everything?',
  maximumLabel: 'Maximum you would pay',
  maximumHelp: 'Nothing is calculated until this is entered.',
  maximumError: 'Enter the most you would pay to see an estimate.',
  submit: 'See potential profit',
  totalLabel: 'Estimated total cost',
  profitLabel: 'Potential profit',
  totalTip: 'We add applicable fees and your chosen transport cost to the VAT-inclusive bid.',
  profitTip: 'We subtract the estimated total cost from the low and high resale estimates.',
  customise: 'Customise your profit estimator',
  transportLabel: 'Transport with BCA',
  transportOn: 'BCA transport is included.',
  transportOff: 'Enter your own transport cost.',
  ownLabel: 'Your transport cost',
  ownHelp: 'Enter what you expect to pay for transport.',
  ownError: 'Enter your transport cost in euros.',
  country: 'Delivery country',
  storage: 'Storage fees for the 5-day pickup window are excluded.'
};

const wand = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20 15 9"/><path d="m14 5 1-2 1 2 2 1-2 1-1 2-1-2-2-1z"/><path d="M19 12v2M18 13h2M8 4v2M7 5h2"/></svg>';
const info = label => `<button type="button" class="info" aria-label="${escape(label)}"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="currentColor"/><path d="M8 7v4.5M8 4.6v.1" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg></button>`;

export function render(data = fixture) {
  const countries = Object.entries(data.countries)
    .map(([code, country]) => `<option value="${code}"${code === data.defaultCountry ? ' selected' : ''}>${escape(country.name)}</option>`).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'">
<title>Profit estimator · ${escape(data.lot.title)}</title><style>
:root { --ink: #101828; --ink-2: #344054; --ink-3: #475467; --line: #e4e7ec; --brand: #0b6fd8; --brand-ink: #fff;
  --profit: #079455; --error: #d92d20; --tip: #0b2f5b; --canvas: #f2f4f7; }
* { box-sizing: border-box }
body { margin: 0; font: 14px/20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: var(--ink); background: var(--canvas) }
.layout { display: grid; gap: 24px; padding: 24px 16px; max-width: 1320px; margin-inline: auto }
@media (min-width: 1024px) { .layout { grid-template-columns: minmax(0, 1fr) 410px; padding: 32px 60px } }
.lot { background: #fff; border-radius: 16px; padding: 20px; min-height: 120px }
.lot h1 { margin: 0; font-size: 20px; line-height: 28px }
.lot p { margin: 4px 0 0; color: var(--ink-3) }
.side { display: grid; gap: 16px; align-content: start }
.bid { background: #fff; border-radius: 16px; padding: 20px }
.bid strong { display: block; font-size: 28px; line-height: 36px }
.pe { position: relative; background: linear-gradient(135deg, #eaf3fd, #fff 70%); border-radius: 20px; padding: 24px;
  box-shadow: 0 12px 24px -8px rgba(16,24,40,.12), 0 0 0 1px rgba(16,24,40,.04); min-width: 0 }
.pe h2 { display: flex; gap: 8px; align-items: center; margin: 0 0 16px; font-size: 20px; line-height: 28px; font-weight: 600; color: var(--ink) }
.pe h2 svg { color: var(--ink-3) }
.pe form { display: grid; gap: 8px }
.question { margin: 0 0 8px; color: var(--ink-3) }
label, .label { font-weight: 600; color: var(--ink) }
input, select { width: 100%; min-width: 0; min-height: 44px; padding: 10px 12px; font: inherit; font-size: 16px; color: var(--ink);
  background: #fff; border: 1px solid #d0d5dd; border-radius: 8px }
input[aria-invalid="true"] { border-color: var(--error) }
.help { margin: 0; font-size: 12px; line-height: 18px; color: var(--ink-3) }
.error { margin: 0; font-size: 12px; line-height: 18px; color: var(--error) }
.primary { min-height: 46px; margin-top: 8px; border: 0; border-radius: 999px; background: var(--brand); color: var(--brand-ink);
  font: inherit; font-size: 16px; font-weight: 600; cursor: pointer }
:focus-visible { outline: 3px solid var(--brand); outline-offset: 2px }
.tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px }
.tile { position: relative; background: #fff; border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px; min-width: 0 }
.tile-head { display: flex; justify-content: space-between; gap: 4px; align-items: start; color: var(--ink-2) }
.tile output { display: block; font-size: 28px; line-height: 36px; font-weight: 700; white-space: nowrap; overflow-wrap: normal }
.tile.profit output { color: var(--profit); font-size: 22px }
@media (max-width: 400px) { .pe { padding: 20px 16px } .tile { padding: 8px } .tile output { font-size: 26px; line-height: 34px } .tile.profit output { font-size: 19px } }
.info { flex: none; display: grid; place-items: center; width: 24px; height: 24px; margin: -4px -4px 0 0; padding: 0; border: 0;
  border-radius: 50%; background: none; color: var(--ink-2); cursor: pointer }
.tip { position: absolute; z-index: 2; top: 36px; left: 8px; right: -40px; max-width: 260px; padding: 10px 14px; border-radius: 8px;
  background: var(--tip); color: #fff; font-weight: 600; text-align: center; box-shadow: 0 8px 16px rgba(16,24,40,.18) }
.profit .tip { left: auto; right: 0 }
.link { display: block; margin: 16px auto 0; padding: 8px; border: 0; background: none; color: var(--brand); font: inherit;
  font-weight: 600; cursor: pointer; text-align: center }
.panel { display: grid; gap: 12px; margin-top: 12px; padding: 16px; background: #fff; border: 1px solid var(--line); border-radius: 12px }
.switch-row { display: flex; justify-content: space-between; gap: 12px; align-items: start }
.switch-row p { margin: 0; font-size: 12px; line-height: 18px; color: var(--ink-3) }
[role="switch"] { flex: none; position: relative; width: 44px; height: 24px; margin-top: 2px; border: 0; border-radius: 12px; background: #667085; cursor: pointer }
[role="switch"]::after { content: ""; position: absolute; top: 2px; left: 2px; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: transform .15s }
[role="switch"][aria-checked="true"] { background: var(--brand) }
[role="switch"][aria-checked="true"]::after { transform: translateX(20px) }
.field { display: grid; gap: 6px }
dl { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px 16px; margin: 0 }
dt { color: var(--ink-2) }
dd { margin: 0; font-weight: 600; text-align: right; white-space: nowrap }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap }
[hidden] { display: none !important }
@media (prefers-reduced-motion: reduce) { [role="switch"]::after { transition: none } }
</style></head><body><main class="layout">
<section class="lot" aria-label="Lot"><h1>${escape(data.lot.title)}</h1><p>${escape(data.lot.subtitle)} · ${escape(data.lot.origin)}</p></section>
<div class="side">
<section class="bid" aria-label="Bidding"><span class="label">Current bid</span><strong>${format.headline(data.lot.currentBidInclVat)}</strong>
<p class="help">Includes VAT</p></section>
<section class="pe" aria-labelledby="pe-title">
<h2 id="pe-title" tabindex="-1">${wand}${copy.title}</h2>
<form id="pe-form" novalidate>
<p class="question" id="pe-question">${copy.question}</p>
<label for="pe-max">${copy.maximumLabel}</label>
<input id="pe-max" name="maximum" inputmode="numeric" autocomplete="off" placeholder="€0" aria-describedby="pe-question pe-help pe-max-error">
<p class="help" id="pe-help">${copy.maximumHelp}</p>
<p class="error" id="pe-max-error" hidden></p>
<button class="primary" type="submit">${copy.submit}</button>
</form>
<div id="pe-results" hidden>
<div class="tiles">
<div class="tile total"><div class="tile-head"><span id="pe-total-label">${copy.totalLabel}</span>${info(`About ${copy.totalLabel.toLowerCase()}`)}
<div class="tip" role="tooltip" id="pe-total-tip" hidden>${copy.totalTip}</div></div><output id="pe-total" aria-labelledby="pe-total-label"></output></div>
<div class="tile profit"><div class="tile-head"><span id="pe-profit-label">${copy.profitLabel}</span>${info(`About ${copy.profitLabel.toLowerCase()}`)}
<div class="tip" role="tooltip" id="pe-profit-tip" hidden>${copy.profitTip}</div></div><output id="pe-profit" aria-labelledby="pe-profit-label"></output></div>
</div>
<button class="link" type="button" id="pe-customise" aria-expanded="false" aria-controls="pe-panel">${copy.customise}</button>
<div class="panel" id="pe-panel" hidden>
<div class="switch-row"><div><span class="label" id="pe-transport-label">${copy.transportLabel}</span><p id="pe-transport-desc">${copy.transportOn}</p></div>
<button type="button" role="switch" id="pe-transport" aria-checked="true" aria-labelledby="pe-transport-label" aria-describedby="pe-transport-desc"></button></div>
<div class="field" id="pe-own" hidden><label for="pe-own-cost">${copy.ownLabel}</label>
<input id="pe-own-cost" inputmode="numeric" autocomplete="off" value="${format.entered(data.ownTransportExample)}" aria-describedby="pe-own-help pe-own-error">
<p class="help" id="pe-own-help">${copy.ownHelp}</p><p class="error" id="pe-own-error" hidden></p></div>
<div class="field"><label for="pe-country">${copy.country}</label><select id="pe-country">${countries}</select></div>
<dl id="pe-lines"></dl>
<p class="help">${copy.storage}</p>
</div>
</div>
<p class="visually-hidden" role="status" aria-live="polite" id="pe-status"></p>
</section>
</div></main>
<script>
${logic}
const data = ${JSON.stringify(data)};
const copy = ${JSON.stringify(copy)};
const $ = id => document.getElementById(id);
const state = {maximum: null, transport: 'bca', own: data.ownTransportExample};
function showError(input, message, text) {
  message.textContent = text; message.hidden = !text;
  if (text) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
}
function update(announce) {
  const result = estimate(data, {country: $('pe-country').value, transport: state.transport, ownTransport: state.own});
  $('pe-total').textContent = format.headline(result.total);
  $('pe-profit').textContent = profitRange(result.profit);
  $('pe-lines').innerHTML = result.lines.map(line => '<dt>' + line.label + '</dt><dd data-line="' + line.id + '">' + format.amount(line.amount) + '</dd>').join('');
  if (announce) $('pe-status').textContent = copy.totalLabel + ' ' + format.headline(result.total) + '. ' + copy.profitLabel + ' ' +
    format.compact(result.profit.low) + ' to ' + format.compact(result.profit.high) + '.';
}
$('pe-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = $('pe-max');
  const value = parseEuro(input.value);
  if (value === null) { showError(input, $('pe-max-error'), copy.maximumError); input.focus(); return; }
  showError(input, $('pe-max-error'), '');
  state.maximum = value;
  input.value = format.entered(value);
  $('pe-form').hidden = true;
  $('pe-results').hidden = false;
  update(true);
  $('pe-title').focus();
});
for (const tile of document.querySelectorAll('.tile')) {
  const button = tile.querySelector('.info');
  const tip = tile.querySelector('[role=tooltip]');
  button.setAttribute('aria-describedby', tip.id);
  const show = () => { for (const other of document.querySelectorAll('[role=tooltip]')) other.hidden = other !== tip; };
  const hide = () => { tip.hidden = true; };
  button.addEventListener('mouseenter', show); button.addEventListener('focus', show);
  button.addEventListener('mouseleave', () => { if (document.activeElement !== button) hide(); });
  button.addEventListener('blur', hide);
  button.addEventListener('keydown', event => { if (event.key === 'Escape') hide(); });
}
$('pe-customise').addEventListener('click', () => {
  const open = $('pe-customise').getAttribute('aria-expanded') !== 'true';
  $('pe-customise').setAttribute('aria-expanded', String(open));
  $('pe-panel').hidden = !open;
});
$('pe-transport').addEventListener('click', () => {
  const on = $('pe-transport').getAttribute('aria-checked') !== 'true';
  $('pe-transport').setAttribute('aria-checked', String(on));
  $('pe-transport-desc').textContent = on ? copy.transportOn : copy.transportOff;
  $('pe-own').hidden = on;
  state.transport = on ? 'bca' : 'own';
  if (!on) state.own = parseEuro($('pe-own-cost').value) ?? 0;
  update(true);
});
$('pe-own-cost').addEventListener('input', event => {
  const text = event.target.value.trim();
  const value = text === '' ? null : parseEuro(text);
  showError(event.target, $('pe-own-error'), value === null ? copy.ownError : '');
  if (value !== null) { state.own = value; update(true); }
});
$('pe-country').addEventListener('change', () => update(true));
</script></body></html>`;
}
