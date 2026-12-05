import { readFileSync } from 'node:fs';
import { format } from './estimate.mjs';
import iconsA from './icons-a.mjs';
import iconsB from './icons-b.mjs';

const here = new URL('./', import.meta.url);
export const fixture = JSON.parse(readFileSync(new URL('fixture.json', here)));
// The browser runs the same calculation module as the tests: its exports become plain declarations.
const logic = readFileSync(new URL('estimate.mjs', here), 'utf8').replace(/^export /gm, '');
const icon = {...iconsA, ...iconsB};
const i = (name, label) => label ? icon[name].replace('<svg ', `<svg role="img" aria-label="${label}" `) : icon[name].replace('<svg ', '<svg aria-hidden="true" focusable="false" ');
const escape = text => String(text).replace(/[&<>"]/g, character => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[character]);

// Copy from the approved Figma states (5063:3228, 5062:21582, 5062:22040, 5068:30871, 5068:30889). Error copy is proposed.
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

// Lot content from the VDP reference (5063:3228). Synthetic example data.
const keyFacts = [['mileage', '25.847', 'km'], ['calendar', '2015', 'Year'], ['transmission', 'Automatic', 'Transmission'], ['fuel', 'Petrol', 'Fuel type']];
const specLeft = [['Make', '', 'BMW'], ['Model', '', 'Series 3'], ['Body type', 'taxi', 'SUV'], ['Vehicle type', '', 'Commercial'], ['Fuel', 'fuel', 'Petrol'],
  ['No. of Doors', 'doors', '5'], ['No. of Seats', 'seats', '6'], ['Colour', 'swatch-red', 'Red'], ['Colour Type', 'swatch-metallic', 'Metallic'], ['No.of Keys', 'key', '2']];
const specRight = [['Mileage', 'mileage', '77,603 miles'], ['Transmission', 'transmission', 'Automatic'], ['No. of Gears', 'transmission', '6'], ['Power PS', 'engine', '-'],
  ['Power KW', 'engine', '75kw'], ['Co2 Emissions', 'co2', '25g/km'], ['Cylinder Capacity', 'co2', '-'], ['Battery Size:', 'key', '2'], ['Battery Ownership:', 'key', '2'], ['Charging Cables:', 'key', '2']];
const ownership = [['Log book', 'success', 'V5 Present'], ['No. of Owners', 'owners', '2'], ['Build Year', 'age', '10/07/2020'], ['Registration Date', 'age', '10/07/2020']];
const ownershipRight = [['VAT type', 'success', 'VAT Qualifying'], ['Imported', 'success', 'Yes'], ['Can be Exported', 'success', 'Yes']];
const service = [['Service History Present', 'success', 'Invoice/Receipt'], ['Last Service Date', 'calendar', '17/11/2023'], ['Last Service Odometer', 'calendar', '17/11/2023']];
const serviceRight = [['Mileage to Next Service', 'mileage', '8.605 kms'], ['MOT Date', 'mot', '05/12/2024'], ['Service Document', 'report', 'Link']];
const equipment = [
  'Air Conditioning Name:  ACunits\nCentral Locking:  Yes\nDiesel Particulate Filter:  Yes\nElectric Range:  123-4\nElectricity Supply:  AC\nFront Parking Sensors Name:  FParkSens\nMachinery Power Output Unit:  KW\nRear Parking Sensors Name:  RParkSens\nStability Control:  Yes\nAnti-lock Braking:  Yes\nCorrelated NEDC CO2 (g/km):  245\nElectric Consumption:  10\nElectric Range Unit:  M\nEmission Measurement Standard:  NEDC\nFuel Consumption Combined:  123\nMachinery Power Output:  24 KW\nPower Assisted Steering:  Yes\nRemote Central Locking:  Yes\nTraction Control Name:  ControlESP',
  'Battery State of Health:  50 (40 euros)\nCO2 Rating:  N/A\nElectric Consumption Unit:  KWHM\nEngine Rating:  g/km\nEngine Euro Emission Standard:  2023\nFuel Consumption Combined Unit :  M\nMachinery Type:  M\nParking Pilot:  PA ESP\nReversing Camera:  Yes\nTraction Control:  Yes\nBattery Warranty:  Yes\nCruise Control Name:  PA ESP\nEngine Pre-Heating:  Yes\nEngine Rating CV:  34\nFront Parking Sensors:  Yes\nMachinery Engine Make:  LD\nParking Assistance:  Yes\nRear Parking Sensors:  Yes\nStability Control Name:  Stability ESP'];
const footerColumns = [['About BCA', ['About Us', 'Careers', 'News', 'Constellation Automotive Group']], ['Useful links', ['Buy With Us', 'Sell With Us', 'Services', 'Locations']],
  ['Help', ['Contact Us', 'Customer Claims', 'FAQs', 'Glossary of Terms']], ['Partners', ['WeBuyAnyCar', 'DVLA Auctions', 'cinch']],
  ['Sell', ['Guide to selling', 'Sell your vehicle(s)', 'Driver Sales']], ['Buy', ['Guide to buying', 'BCA Buyer App', 'BCA Partner Finance']],
  ['Products', ['BCA Essential Check', 'BCA Dealer Pro', 'BCA Consumer Pro', 'BCA Logistics', 'BCA Automotive Services']], ['Products', ['Vehicle Preparation', 'Vehicle Bodyshop', 'AutoOnShow']]];

const gradeA = '<span class="grade-a" aria-hidden="true">A</span>';
const rowIcon = name => name === 'swatch-red' ? '<span class="swatch" style="background:#d63d27" aria-hidden="true"></span>' :
  name === 'swatch-metallic' ? '<span class="swatch metallic" aria-hidden="true"></span>' : name === 'age' ? '<span class="chip warn">4 yr 2 mo</span>' :
  name === 'mot' ? '<span class="chip warn">2.5 mos left</span>' : name ? i(name) : '';
const infoRows = rows => rows.map(([label, glyph, value]) => `<div class="info-row"><dt>${label}</dt><dd>${rowIcon(glyph)}<span>${value}</span></dd></div>`).join('');

function header() {
  return `<header class="site-header"><a class="logo" href="#" aria-label="BCA home">${i('logo')}</a>
<nav aria-label="Main"><a href="#" class="nav-sales">Sales<span class="live">Live${i('live')}</span></a><a href="#">Vehicle search</a><a href="#">MyBCA</a><a href="#">${i('help')}Support</a></nav>
<label class="nav-search">${i('search')}<span class="visually-hidden">Search vehicles or sales</span><input type="search" placeholder="Search vehicles or sales"></label>
<div class="utilities"><a href="#" class="lang">${i('world16')}PT</a><a href="#" class="util" aria-label="Purchases">${i('gavel')}</a><a href="#" class="util" aria-label="Favourites">${i('heartHeader')}</a><a href="#" class="avatar" aria-label="Account">BM</a></div></header>`;
}

function gallery(asset) {
  const thumbs = [1, 2, 3, 2, 3].map((n, index) => `<button class="thumb${index === 0 ? ' active' : ''}" aria-label="Photo ${index + 1}"><img src="${asset}car-thumb-${n}.png" alt="" width="140" height="80"></button>`).join('');
  return `<section class="gallery" aria-label="Photos"><div class="hero"><img src="${asset}car-main.png" alt="Red SUV, front three-quarter view" width="869" height="476">
<span class="badge-winning">Winning</span><button class="fav" aria-label="Remove from favourites">${i('heartRed')}</button>
<div class="hero-controls"><button class="pill" aria-label="360 view">${i('deg360')}</button><button class="pill">${i('video')}Video</button>
<span class="dots" aria-hidden="true"><span class="dot active"></span><span class="dot"></span><span class="dot"></span></span><button class="pill gallery-button">${i('grid')}Gallery</button></div></div>
<div class="thumbs"><button class="round" aria-label="Previous photo">${i('arrowLeftBtn')}</button>${thumbs}<button class="round" aria-label="Next photo">${i('arrowRightBtn')}</button></div></section>`;
}

function details() {
  const facts = keyFacts.map(([glyph, value, label]) => `<li>${i(glyph)}<strong>${value}</strong><span>${label}</span></li>`).join('') +
    `<li>${i('grade1')}<strong>Cosmetical</strong><span>Appraisal</span></li><li>${gradeA}<strong>Mechanical</strong><span>Grading</span></li>`;
  return `<section class="card details" aria-label="Vehicle details"><ul class="facts">${facts}</ul>
<h2 class="h-sm">Specification</h2><dl class="cols"><div>${infoRows(specLeft)}</div><div>${infoRows(specRight)}</div></dl>
<h2 class="h-sm">Ownership</h2><dl class="cols"><div>${infoRows(ownership)}</div><div>${infoRows(ownershipRight)}</div></dl>
<div class="seller-notes"><span>Seller notes:</span><strong>This is a non runner vehicle, so all lights turns on but the engine is non working. So please have that in mind while buying this lot.</strong></div></section>
<section class="card"><h2 class="h-md">Lot location</h2><div class="location"><p>Salobral_Stock s/n Avda. Andalucia km 10,800 Madrid, 28021 Spain</p><button class="btn-small">Copy location${i('copy')}</button></div></section>
<section class="card"><h2 class="h-md">Service history</h2><dl class="cols"><div>${infoRows(service)}</div><div>${infoRows(serviceRight)}</div></dl></section>
<section class="card"><div class="title-row"><h2 class="h-md">Inspections</h2><span class="checked">${i('bcaBadge')}BCA Checked${i('infoCircle')}</span></div>
<ul class="facts four"><li>${i('success')}<strong>Insurance Total Loss</strong><span>Transmission</span></li><li>${i('success')}<strong>Roadworthy</strong><span>Fuel type</span></li>
<li>${i('grade1')}<strong>Cosmetical Report</strong><a href="#">See Document${i('mapMarker')}</a></li><li>${gradeA}<strong>Mechanical Report</strong><a href="#">See Document${i('mapMarker')}</a></li></ul>
<details class="docs" open><summary><span class="h-xs">Condition and Documents</span><span class="chip ok">12 Docs Present</span>${i('chevronUp')}</summary>
<table><thead><tr><th scope="col">Name</th><th scope="col">Action</th></tr></thead><tbody>${['Overview Document', 'Overview Document', 'Car Check Video'].map(name =>
  `<tr><td>${name}</td><td><a class="btn-outline" href="#">See Details${i('link')}</a></td></tr>`).join('')}</tbody></table></details></section>
<section class="card"><div class="title-row"><h2 class="h-md">Equipments Details</h2><label class="search-pill">${i('search')}<span class="visually-hidden">Search equipment</span><input type="search" placeholder="Search"></label></div>
<details class="accordion" open><summary><span class="h-xs">Engine &amp; Technology</span>${i('chevronBlue')}</summary><div class="equipment">${equipment.map(list => `<ul>${list.split('\n').map(item => `<li>${escape(item.trim())}</li>`).join('')}</ul>`).join('')}</div></details>
${['Exterior', 'Interior', 'Audio &amp; Multimedia', 'Wheel Specification', 'Other'].map(title => `<details class="accordion"><summary><span class="h-xs">${title}</span>${i('chevronBlue')}</summary><p class="help">No items listed for this example.</p></details>`).join('')}</section>`;
}

function bidCard(data) {
  return `<section class="card bid" aria-label="Lot and bidding"><div class="bid-head"><h1>${escape(data.lot.title)}</h1><p>${escape(data.lot.subtitle)}</p>
<div class="badges">${i('flag', 'Portugal')}<span class="vrn">${i('side')}<b>D******A</b></span><span class="tag">EV035</span></div></div>
<div class="bid-body"><div class="bid-top"><div><span class="small">Current Bid</span><strong class="price">${format.headline(data.lot.currentBidInclVat)}</strong><span class="xsmall">Includes VAT · Excludes fees</span><a href="#" class="link-u">Price Breakdown</a></div><span class="reserve">Reserve Not Met</span></div>
<div class="stepper"><button aria-label="Decrease bid">${i('minus')}</button><output aria-label="Your bid">€15.000</output><button aria-label="Increase bid">${i('plus')}</button></div>
<button class="btn-primary">Place Bid €15.000</button><span class="or">OR</span><button class="btn-secondary">Buy Now €65.900</button></div>
<div class="sale"><div class="sale-row"><span class="sale-name">${i('home')}Electric Cars Alphabet Sale</span><span class="exclusive">${i('star')}Exclusive</span></div>
<div class="sale-meta"><span>${i('clock')}Tomorrow at 09:00</span><span>${i('countryFlag')}Online</span><span class="public">${i('world18')}Public</span></div>
<div class="note"><span><b>Note:</b> Autotrader price €13.000</span><button aria-label="Edit note">${i('edit')}</button></div></div></section>`;
}

function estimator(data) {
  const countries = Object.entries(data.countries)
    .map(([code, country]) => `<option value="${code}"${code === data.defaultCountry ? ' selected' : ''}>${escape(country.name)}</option>`).join('');
  const tip = (id, text) => `<div class="tip" role="tooltip" id="${id}" hidden>${text}</div>`;
  return `<section class="pe" aria-labelledby="pe-title">
<h2 id="pe-title" tabindex="-1">${i('wand')}${copy.title}</h2>
<form id="pe-form" novalidate>
<p class="question" id="pe-question">${copy.question}</p>
<div class="field"><label for="pe-max">${copy.maximumLabel}</label>
<input id="pe-max" name="maximum" inputmode="numeric" autocomplete="off" placeholder="€0" aria-describedby="pe-question pe-help pe-max-error">
<p class="help" id="pe-help">${copy.maximumHelp}</p><p class="error" id="pe-max-error" hidden></p></div>
<button class="btn-primary" type="submit">${copy.submit}</button>
</form>
<div id="pe-results" hidden>
<div class="tiles">
<div class="tile total"><div class="tile-head"><span id="pe-total-label">${copy.totalLabel}</span><button type="button" class="info" aria-label="About estimated total cost">${i('info')}</button>${tip('pe-total-tip', copy.totalTip)}</div><output id="pe-total" aria-labelledby="pe-total-label"></output></div>
<div class="tile profit"><div class="tile-head"><span id="pe-profit-label">${copy.profitLabel}</span><button type="button" class="info" aria-label="About potential profit">${i('info')}</button>${tip('pe-profit-tip', copy.profitTip)}</div><output id="pe-profit" aria-labelledby="pe-profit-label"></output></div>
</div>
<button class="link" type="button" id="pe-customise" aria-expanded="false" aria-controls="pe-panel">${copy.customise}</button>
<div class="panel" id="pe-panel" hidden>
<div class="switch-row"><div><span class="label" id="pe-transport-label">${copy.transportLabel}</span><p id="pe-transport-desc">${copy.transportOn}</p></div>
<button type="button" role="switch" id="pe-transport" aria-checked="true" aria-labelledby="pe-transport-label" aria-describedby="pe-transport-desc"></button></div>
<div class="field" id="pe-own" hidden><label for="pe-own-cost">${copy.ownLabel}</label>
<input id="pe-own-cost" inputmode="numeric" autocomplete="off" value="${format.entered(data.ownTransportExample)}" aria-describedby="pe-own-help pe-own-error">
<p class="help" id="pe-own-help">${copy.ownHelp}</p><p class="error" id="pe-own-error" hidden></p></div>
<div class="field"><label for="pe-country">${copy.country}</label><div class="select">${i('ptFlag')}<select id="pe-country">${countries}</select>${i('chevronDown16')}</div></div>
<dl id="pe-lines"></dl>
<p class="help">${copy.storage}</p>
</div>
</div>
<p class="visually-hidden" role="status" aria-live="polite" id="pe-status"></p>
</section>`;
}

function footer() {
  return `<footer class="site-footer"><a class="back" href="#top">Back to top${i('arrowUp')}</a><div class="footer-box"><div class="footer-cols">${footerColumns.map(([title, links]) =>
  `<div><h2>${title}</h2><ul>${links.map(link => `<li><a href="#">${escape(link)}</a></li>`).join('')}</ul></div>`).join('')}</div>
<div class="stores"><a href="#" class="store">Download on the App Store</a><a href="#" class="store">Get it on Google Play</a></div>
<div class="legal"><p><a href="#">Terms &amp; Conditions</a> <a href="#">Privacy Policy</a></p><p>British Car Auctions Limited, registered in England and Wales No. 00438886 Registered office: Form 2, 18 Bartley Wood Business Park, Bartley Way, Hook, Hampshire, RG27 9XA, United Kingdom</p><p>© 2026 BCA. All Rights Reserved</p>${i('logo')}</div></div></footer>`;
}

const styles = asset => `
@font-face { font-family: Roboto; font-weight: 400; font-display: swap; src: url(${asset}roboto-latin-400-normal.woff2) format("woff2") }
@font-face { font-family: Roboto; font-weight: 500; font-display: swap; src: url(${asset}roboto-latin-500-normal.woff2) format("woff2") }
@font-face { font-family: Roboto; font-weight: 700; font-display: swap; src: url(${asset}roboto-latin-700-normal.woff2) format("woff2") }
:root { --ink: #1d2948; --ink-2: #47526b; --ink-3: #374d62; --black: #0b0b0b; --line: #e4e6e8; --cta: #0074de; --bg: #f1f2f3; --navy: #040e2f;
  --success: #069c35; --success-bg: #e5f7e6; --success-ink: #245d2a; --warn: #ee9609; --warn-bg: #fef0c7; --warn-ink: #704a18; --error: #d63d27; --tip: #002b52; --shadow: 0 12px 24px rgba(0,0,0,.1) }
* { box-sizing: border-box }
html { scroll-behavior: smooth }
body { margin: 0; font: 16px/1.5 Roboto, system-ui, sans-serif; color: var(--ink); background: var(--bg) }
a { color: var(--cta) } button { font: inherit; cursor: pointer } svg { flex: none }
:focus-visible { outline: 3px solid var(--cta); outline-offset: 2px }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap }
[hidden] { display: none !important }
.site-header { display: flex; align-items: center; gap: 24px; height: 72px; padding: 0 64px; background: var(--navy); color: #fff }
.site-header nav { display: flex; flex: 1; height: 100%; align-items: center }
.site-header nav a { position: relative; display: flex; gap: 8px; align-items: center; height: 100%; padding: 0 16px; color: #fff; text-decoration: none; line-height: 28px }
.live { position: absolute; top: 0; left: 46px; display: flex; gap: 4px; align-items: center; height: 18px; padding: 0 4px; border-radius: 4px; background: var(--success-bg); color: var(--success-ink); font-size: 12px; font-weight: 500 }
.nav-search { display: flex; gap: 12px; align-items: center; width: 232px; padding: 8px 16px 8px 8px; border-radius: 36px; background: #1e2949 }
.nav-search input { min-width: 0; width: 100%; border: 0; background: none; color: #fff; font: inherit; font-size: 14px; text-overflow: ellipsis }
.nav-search input::placeholder { color: #fff; opacity: .5 }
.utilities { display: flex; gap: 4px; align-items: center }
.utilities a { display: flex; gap: 4px; align-items: center; justify-content: center; height: 40px; padding: 0 12px; border-radius: 12px; color: #fff; text-decoration: none; font-size: 14px }
.utilities .util { width: 40px; padding: 0 } .utilities .avatar { width: 40px; margin-left: 8px; border-radius: 24px; background: var(--cta); font-size: 18px; font-weight: 700 }
.vdp { display: grid; grid-template-columns: minmax(0, 871px) 420px; gap: 29px; justify-content: center; padding: 48px 60px; max-width: 1440px; margin: 0 auto }
.main { display: grid; gap: 24px; align-content: start; min-width: 0 }
.side { display: grid; gap: 12px; align-content: start; position: sticky; top: 16px; align-self: start }
.card { background: #fff; border-radius: 24px; box-shadow: var(--shadow); padding: 36px }
.gallery { border-radius: 24px; box-shadow: var(--shadow); background: #fff; overflow: hidden }
.hero { position: relative } .hero img { display: block; width: 100%; height: auto; aspect-ratio: 869 / 476; object-fit: cover }
.badge-winning { position: absolute; top: 24px; left: 24px; height: 40px; padding: 0 16px; border-radius: 8px; background: var(--success); color: #fff; font-size: 18px; font-weight: 700; line-height: 40px }
.fav { position: absolute; top: 24px; right: 24px; display: grid; place-items: center; width: 48px; height: 48px; padding: 0; border: 0; background: none }
.hero-controls { position: absolute; left: 24px; right: 16px; bottom: 21px; display: flex; gap: 6px; align-items: center }
.pill { display: flex; gap: 4px; align-items: center; height: 35px; padding: 0 16px; border: 0; border-radius: 16px; background: #fff; color: var(--cta); font-size: 14px; font-weight: 700 }
.gallery-button { margin-left: auto }
.dots { display: flex; gap: 16px; margin: 0 auto } .dot { width: 16px; height: 16px; border-radius: 16px; background: var(--line) } .dot.active { width: 40px; background: var(--cta) }
.thumbs { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 16px }
.thumb { padding: 0; border: 2px solid transparent; border-radius: 12px; overflow: hidden; background: none; line-height: 0 } .thumb.active { border-color: var(--cta) }
.thumb img { width: 140px; height: 80px; object-fit: cover } .round { padding: 0; border: 0; background: none; line-height: 0 }
.facts { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; margin: 0 0 24px; padding: 0; list-style: none }
.facts.four { grid-template-columns: repeat(4, minmax(0, 1fr)) }
.facts li { display: grid; justify-items: center; align-content: center; gap: 4px; min-height: 136px; padding: 16px 8px; border: 1px solid var(--line); border-radius: 16px; text-align: center }
.facts strong { font-size: 16px; line-height: 24px } .facts span { font-size: 12px; line-height: 18px } .facts a { display: flex; gap: 4px; align-items: center; font-size: 14px; font-weight: 700; text-decoration: none }
.grade-a { display: grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; background: var(--success); color: #fff; font-size: 12px; font-weight: 700 }
.h-sm { margin: 24px 0; font-size: 18px; line-height: 27px } .h-md { margin: 0 0 24px; font-size: 24px; line-height: 36px } .h-xs { font-size: 18px; font-weight: 700; line-height: 27px }
.cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 24px; margin: 0 }
.info-row { display: grid; grid-template-columns: 136px minmax(0, 1fr); gap: 8px; align-items: center; min-height: 60px }
.info-row dt { font-size: 16px } .info-row dd { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 0; font-size: 18px; font-weight: 700 }
.swatch { width: 24px; height: 24px; border-radius: 50%; border: 1px solid var(--line) } .swatch.metallic { background: linear-gradient(135deg, #f1f2f3, #a5aab5) }
.chip { display: inline-flex; align-items: center; height: 28px; padding: 0 8px; border-radius: 8px; font-size: 16px; font-weight: 700 }
.chip.warn { background: var(--warn-bg); color: var(--warn-ink) } .chip.ok { height: 24px; background: var(--success-bg); color: var(--success-ink); font-size: 14px }
.seller-notes { display: grid; margin-top: 12px; padding: 12px; border-radius: 12px; background: var(--bg) }
.location { display: flex; justify-content: space-between; gap: 16px; align-items: center } .location p { margin: 0 }
.btn-small { display: flex; gap: 8px; align-items: center; height: 40px; padding: 0 16px; border: 0; border-radius: 24px; background: var(--cta); color: #fff; font-size: 14px; font-weight: 700; white-space: nowrap }
.title-row { display: flex; justify-content: space-between; gap: 16px; align-items: center; margin-bottom: 24px } .title-row .h-md { margin: 0 }
.checked { display: flex; gap: 4px; align-items: center; font-size: 20px; font-weight: 500 }
details summary { list-style: none; display: flex; gap: 12px; align-items: center; cursor: pointer } details summary::-webkit-details-marker { display: none }
details summary svg { margin-left: auto; transform: rotate(180deg); transition: transform .2s } details[open] summary svg { transform: none }
.docs { padding: 32px 24px; border: 1px solid var(--line); border-radius: 16px }
.docs table { width: 100%; margin-top: 24px; border-collapse: collapse; font-size: 16px }
.docs th { padding: 20px; border-bottom: 1px solid var(--line); font-size: 14px; font-weight: 400; text-align: left } .docs th:last-child, .docs td:last-child { text-align: center }
.docs td { height: 80px; padding: 0 20px; border-bottom: 1px solid var(--line); color: var(--ink-2); font-weight: 700 }
.btn-outline { display: inline-flex; gap: 8px; align-items: center; height: 40px; padding: 0 16px; border: 1px solid var(--line); border-radius: 24px; font-size: 14px; font-weight: 400; text-decoration: none }
.search-pill { display: flex; gap: 8px; align-items: center; width: 142px; padding: 10px 18px; border: 1px solid var(--line); border-radius: 24px }
.search-pill svg { width: 18px; height: 18px } .search-pill svg path { fill: var(--ink-2) } .search-pill input { width: 100%; min-width: 0; border: 0; font: inherit; font-size: 16px }
.accordion { padding: 24px 0; border-top: 4px solid var(--bg) } .equipment { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 24px; margin-top: 24px }
.equipment ul { margin: 0; padding-left: 20px; line-height: 24px } .help { margin: 0; font-size: 12px; line-height: 1.4; color: var(--ink-2) }
.bid { padding: 0; overflow: hidden } .bid-head { padding: 32px 24px; border-bottom: 1px solid rgba(1,1,46,.08) }
.bid h1 { margin: 0; font-size: 24px; line-height: 36px } .bid-head p { margin: 0 0 8px }
.badges { display: flex; flex-wrap: wrap; gap: 8px; align-items: center } .vrn { display: flex; height: 24px } .vrn b { padding: 0 8px; border: 1px solid var(--line); border-left: 0; border-radius: 0 4px 4px 0; font-size: 14px; line-height: 22px }
.tag { height: 24px; padding: 0 8px; border-radius: 4px; background: #e8f4fe; color: #002b52; font-size: 14px; font-weight: 700; line-height: 24px }
.bid-body { display: grid; gap: 8px; padding: 32px 24px } .bid-top { display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px }
.bid-top > div { display: grid } .small { font-size: 14px } .xsmall { font-size: 12px; line-height: 1.4 } .price { color: var(--black); font-size: 40px; line-height: 48px }
.link-u { font-size: 14px; font-weight: 700 } .reserve { height: 32px; padding: 0 12px; border-radius: 8px; background: var(--warn); color: #fff; font-weight: 700; line-height: 32px; white-space: nowrap }
.stepper { display: grid; grid-template-columns: 56px 1fr 56px; height: 56px; border: 2px solid var(--cta); border-radius: 32px; overflow: hidden }
.stepper button { display: grid; place-items: center; border: 0; background: #fff; padding: 0 } .stepper output { display: grid; place-items: center }
.btn-primary { width: 100%; height: 48px; border: 0; border-radius: 24px; background: var(--cta); color: #fff; font-size: 16px; font-weight: 700 }
.btn-secondary { width: 100%; height: 48px; border: 1px solid var(--cta); border-radius: 24px; background: #fff; color: var(--cta); font-size: 16px; font-weight: 700 }
.or { justify-self: center; font-size: 14px } .sale { display: grid; gap: 8px; padding: 24px 24px 32px }
.sale-row { display: flex; justify-content: space-between; gap: 8px; align-items: center } .sale-name { display: flex; gap: 4px; align-items: center; font-size: 18px; font-weight: 700 }
.exclusive { display: flex; gap: 4px; align-items: center; height: 24px; padding: 0 8px; border-radius: 4px; background: #000; color: #fff; font-size: 14px; font-weight: 700 }
.sale-meta { display: flex; flex-wrap: wrap; gap: 0 12px; font-size: 14px } .sale-meta span { display: flex; gap: 4px; align-items: center } .public { color: var(--success) }
.note { display: flex; gap: 8px; align-items: center; height: 62px; margin-top: 16px; padding: 0 24px; border-radius: 16px; background: var(--bg); color: var(--ink-3); font-size: 14px }
.note span { flex: 1 } .note button { display: grid; place-items: center; width: 32px; height: 32px; border: 1px solid #c9ccd2; border-radius: 8px; background: #fff }
.pe { display: grid; gap: 16px; padding: 32px 24px; border: 1px solid #e7ecff; border-radius: 24px; background: linear-gradient(135deg, #e8f4fe, #fefeff); box-shadow: var(--shadow) }
.pe h2 { justify-self: start; display: flex; border-radius: 4px; gap: 4px; align-items: center; margin: 0; font-size: 20px; line-height: 23px }
.pe form { display: grid; gap: 16px } .question { margin: 0; color: var(--ink-2); font-size: 14px; line-height: 16px }
.field { display: grid; gap: 4px } .field label, .label { font-size: 14px; font-weight: 700; line-height: 24px }
.field input, .select { width: 100%; min-width: 0; height: 45px; padding: 0 12px; border: 1px solid var(--line); border-radius: 8px; background: #fff; color: var(--ink); font: inherit; font-size: 16px }
.field input[aria-invalid="true"] { border-color: var(--error) } .error { margin: 0; font-size: 12px; line-height: 1.4; color: var(--error) }
.select { display: flex; gap: 8px; align-items: center } .select select { flex: 1; min-width: 0; height: 100%; border: 0; background: none; font: inherit; appearance: none }
.tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px }
.tile { position: relative; min-width: 0; padding: 8px; border: 1px solid var(--line); border-radius: 8px; background: #fff }
.tile-head { display: flex; justify-content: space-between; gap: 4px; align-items: start; font-size: 14px; line-height: 21px }
.tile output { display: block; color: var(--black); font-size: 28px; font-weight: 700; line-height: 40px; white-space: nowrap }
.tile.profit output { color: var(--success); font-size: 24px }
.info { display: grid; place-items: center; width: 24px; height: 24px; margin: -2px -4px 0 0; padding: 0; border: 0; border-radius: 50%; background: none }
.tip { position: absolute; z-index: 3; top: 34px; left: 12px; width: 233px; padding: 12px 16px; border-radius: 8px; background: var(--tip); color: #fff; font-size: 14px; font-weight: 700; line-height: 20px; text-align: center; box-shadow: var(--shadow) }
.profit .tip { left: auto; right: -12px }
.link { justify-self: center; padding: 4px 8px; border: 0; background: none; color: var(--cta); font-size: 14px; font-weight: 700 }
.panel { display: grid; gap: 16px; padding: 16px; border: 1px solid var(--line); border-radius: 12px; background: #fff }
.switch-row { display: flex; justify-content: space-between; gap: 12px; align-items: start } .switch-row p { margin: 0; color: var(--ink-2); font-size: 12px; line-height: 16px }
[role="switch"] { position: relative; flex: none; width: 44px; height: 24px; margin-top: 4px; padding: 0; border: 0; border-radius: 12px; background: #47526b }
[role="switch"]::after { content: ""; position: absolute; top: 2px; left: 2px; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: transform .15s }
[role="switch"][aria-checked="true"] { background: var(--cta) } [role="switch"][aria-checked="true"]::after { transform: translateX(20px) }
#pe-lines { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px 16px; margin: 0; font-size: 14px }
#pe-lines dt { color: var(--ink) } #pe-lines dd { margin: 0; font-weight: 700; text-align: right; white-space: nowrap }
.site-footer { position: relative; padding: 32px 60px 60px; background: var(--bg) }
.back { position: absolute; top: 12px; left: 50%; transform: translateX(-50%); display: flex; gap: 4px; align-items: center; height: 40px; padding: 0 16px; border-radius: 24px; background: #fff; box-shadow: var(--shadow); font-size: 14px; font-weight: 700; text-decoration: none }
.footer-box { max-width: 1320px; margin: 32px auto 0; padding: 48px; border-radius: 24px; background: var(--navy); color: #fff }
.footer-cols { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px }
.footer-cols h2 { margin: 0 0 8px; font-size: 14px } .footer-cols ul { margin: 0; padding: 0; list-style: none; font-size: 12px; line-height: 20px } .footer-cols a { color: #e4e6e8; text-decoration: none }
.stores { display: flex; gap: 12px; margin: 40px 0 24px } .store { padding: 8px 14px; border: 1px solid #a5aab5; border-radius: 8px; color: #fff; font-size: 12px; text-decoration: none }
.legal { display: grid; gap: 8px; font-size: 12px; color: #e4e6e8 } .legal p { margin: 0 } .legal a { color: #fff; margin-right: 12px }
@media (max-width: 1100px) {
  .site-header { justify-content: space-between; padding: 0 16px } .site-header nav, .nav-search, .utilities .lang, .utilities .util { display: none }
  .vdp { grid-template-columns: minmax(0, 1fr); padding: 0 0 24px; gap: 16px }
  .main, .side { display: contents }
  .gallery { order: 1; border-radius: 0; box-shadow: none; background: none } .bid-head { padding-top: 24px } .bid { order: 2 } .pe { order: 3; margin: 0 16px } .details { order: 4 } .main > .card:not(.details) { order: 5 }
  .card { border-radius: 0; padding: 24px 16px; box-shadow: none }
  .hero-controls .pill:not(.gallery-button), .thumbs { display: none } .hero img { aspect-ratio: 375 / 287 }
  .facts { grid-template-columns: repeat(3, minmax(0, 1fr)) } .facts.four { grid-template-columns: repeat(2, minmax(0, 1fr)) } .facts li { min-height: 104px }
  .cols, .equipment { grid-template-columns: minmax(0, 1fr) } .info-row { min-height: 48px }
  .location { flex-direction: column; align-items: start } .docs { padding: 16px } .docs td, .docs th { padding: 0 8px }
  .site-footer { padding: 32px 0 0 } .footer-box { border-radius: 24px 24px 0 0; padding: 32px 16px } .footer-cols { grid-template-columns: repeat(2, minmax(0, 1fr)) } .stores { flex-wrap: wrap }
}
@media (max-width: 400px) { .tile output { font-size: 24px; line-height: 34px } .tile.profit output { font-size: 19px } .price { font-size: 36px } }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto } [role="switch"]::after, details summary svg { transition: none } }
`;

const script = data => `
${logic}
const data = ${JSON.stringify(data)};
const copy = ${JSON.stringify(copy)};
const $ = id => document.getElementById(id);
const state = {maximum: null, transport: 'bca', own: data.ownTransportExample};
function showError(input, message, text) {
  message.textContent = text; message.hidden = !text;
  if (text) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
}
// Digits only, "€" prefix and dot thousands while typing; the caret keeps its place among the digits.
function mask(input) {
  const before = input.value;
  const result = maskEuro(before, input.selectionStart ?? before.length);
  if (result.text !== before) { input.value = result.text; if (document.activeElement === input) input.setSelectionRange(result.caret, result.caret); }
  return result.value;
}
for (const input of [$('pe-max'), $('pe-own-cost')]) {
  input.addEventListener('beforeinput', event => {
    if (event.inputType && event.inputType.startsWith('insert') && event.data && !/^[\\d\\s.,€]+$/.test(event.data)) event.preventDefault();
  });
}
function update(announce) {
  const result = estimate(data, {country: $('pe-country').value, transport: state.transport, ownTransport: state.own});
  $('pe-total').textContent = format.headline(result.total);
  $('pe-profit').textContent = profitRange(result.profit);
  $('pe-lines').innerHTML = result.lines.map(line => '<dt>' + line.label + '</dt><dd data-line="' + line.id + '">' + format.amount(line.amount) + '</dd>').join('');
  if (announce) $('pe-status').textContent = copy.totalLabel + ' ' + format.headline(result.total) + '. ' + copy.profitLabel + ' ' +
    format.compact(result.profit.low) + ' to ' + format.compact(result.profit.high) + '.';
}
$('pe-max').addEventListener('input', event => { mask(event.target); if (event.target.getAttribute('aria-invalid')) showError(event.target, $('pe-max-error'), ''); });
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
  const value = mask(event.target);
  const valid = value !== null && value > 0;
  showError(event.target, $('pe-own-error'), valid ? '' : copy.ownError);
  if (valid) { state.own = value; update(true); }
});
$('pe-country').addEventListener('change', () => update(true));
`;

export function render(data = fixture, {asset = 'assets/'} = {}) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' data:; font-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'">
<title>${escape(data.lot.title)} · Profit estimator prototype</title><style>${styles(asset)}</style></head>
<body id="top">${header()}
<main class="vdp"><div class="main">${gallery(asset)}${details()}</div><aside class="side" aria-label="Bidding and estimate">${bidCard(data)}${estimator(data)}</aside></main>
${footer()}
<script>${script(data)}</script></body></html>`;
}
