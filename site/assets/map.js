import {lanes, stages, edges, entries, runtime} from './workflow.js';

const $ = (sel, root = document) => root.querySelector(sel);
const ns = 'http://www.w3.org/2000/svg';
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const byId = Object.fromEntries(stages.map((s, i) => [s.id, {...s, index: i}]));
const laneOf = id => lanes.find(l => l.id === id);

let quietFocus = false;            // focus returned after closing a dialog should not re-select
const viewport = $('#map-viewport'), world = $('#map-world'), wires = $('#map-wires'), tools = $('#map-tools');
const CARD = 228, PITCH = 268, ROW_GAP = 150, TOP = 96, LEFT = 30;

// ---------- DOM ----------
const laneEls = lanes.map(l => {
  const el = document.createElement('div');
  el.className = 'map-lane';
  el.textContent = l.label;
  world.append(el);
  return el;
});
const nodes = stages.map((s, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'map-node';
  b.dataset.id = s.id;
  b.style.setProperty('--accent', s.accent);
  b.setAttribute('aria-haspopup', 'dialog');
  b.innerHTML = `<span class="stage-marker">${String(i + 1).padStart(2, '0')} · ${esc(laneOf(s.lane).label.split(' · ')[0])}</span>
    <strong class="node-title">${esc(s.title)}</strong><span class="purpose">${esc(s.purpose)}</span><span class="output">${esc(s.output)}</span>`;
  b.addEventListener('click', () => openStage(s.id));
  b.addEventListener('focus', () => { if (!quietFocus) highlight(s.id); });
  world.append(b);
  return b;
});
const branches = edges.filter(e => e[2]).map(([from, to, label]) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'map-branch';
  b.dataset.from = from; b.dataset.to = to;
  b.innerHTML = `${esc(label)}<span class="linear-target"> → ${esc(byId[to].title)}</span>`;
  b.setAttribute('aria-label', `${label}: go to ${byId[to].title}`);
  b.addEventListener('click', () => { highlight(to); nodes[byId[to].index].focus({preventScroll: true}); reveal(nodes[byId[to].index]); });
  world.append(b);
  return b;
});
const entryEls = entries.map(e => {
  const el = document.createElement('div');
  el.className = 'map-entry';
  el.dataset.to = e.to;
  el.textContent = e.label;
  world.append(el);
  return el;
});

// ---------- Dialogs ----------
const dialog = $('#stage-detail');
let opener;
function openStage(id) {
  const s = byId[id];
  opener = nodes[s.index];
  highlight(id);
  dialog.style.setProperty('--stage-color', s.accent);
  const list = (items, link) => items?.length ? `<ul class="sd-list">${items.map(x => link ? `<li><a href="${x.href}" target="_blank" rel="noopener">${esc(x.name)}</a></li>` : `<li>${esc(x)}</li>`).join('')}</ul>` : '<p>–</p>';
  const skillLinks = s.skills.map(n => ({name: n, href: `https://github.com/mauriciotpo/design-intelligence-os/blob/main/skills/${n}/SKILL.md`}));
  dialog.innerHTML = `<header class="sd-head"><div><span class="sd-marker">${String(s.index + 1).padStart(2, '0')} · ${esc(laneOf(s.lane).label)}</span><h2 id="sd-title">${esc(s.title)}</h2></div>
    <button type="button" data-close autofocus>Close</button></header>
    <div class="sd-body">
      <details class="sd-section" open><summary>What do I say?</summary><div class="sd-answer">
        <p>Describe the moment in your own words, in Portuguese or English. The <code>bca-design</code> router picks the playbook.</p>
        <p class="sd-prompt" tabindex="0">${esc(s.say)}</p><button type="button" data-copy>Copy</button> <span role="status" class="sd-copy-status"></span>
      </div></details>
      <details class="sd-section" open><summary>What does the AI do?</summary><div class="sd-answer">
        <p>${esc(s.ai)}</p>
        <dl><div class="sd-field"><dt>BCA skills</dt><dd>${list(skillLinks, true)}</dd></div>
        ${s.agents ? `<div class="sd-field"><dt>Subagents</dt><dd>${list(s.agents)}<p class="sd-note">In your virtual office they appear as extra characters next to the main Claude.</p></dd></div>` : ''}
        ${s.external ? `<div class="sd-field"><dt>External skills</dt><dd>${list(s.external)}</dd></div>` : ''}</dl>
        <p class="sd-note">Ends with a work report: skills used, what was done and why, what needs you.</p>
      </div></details>
      <details class="sd-section" open><summary>Who decides, and what comes out?</summary><div class="sd-answer"><dl>
        <div class="sd-field"><dt>Human decision</dt><dd>${esc(s.human)}</dd></div>
        <div class="sd-field"><dt>Deliver</dt><dd>${esc(s.deliver)}</dd></div>
        ${s.advance ? `<div class="sd-field"><dt>Advance when</dt><dd>${esc(s.advance)}</dd></div>` : ''}
        ${s.back ? `<div class="sd-field"><dt>Go back when</dt><dd>${esc(s.back)}</dd></div>` : ''}
      </dl></div></details>
    </div>`;
  dialog.setAttribute('aria-labelledby', 'sd-title');
  dialog.showModal();
}
dialog.addEventListener('click', async e => {
  if (e.target === dialog || e.target.closest('[data-close]')) return dialog.close();
  if (!e.target.closest('[data-copy]')) return;
  const status = $('.sd-copy-status', dialog);
  try { await navigator.clipboard.writeText($('.sd-prompt', dialog).textContent); status.textContent = 'Copied.'; }
  catch { status.textContent = 'Select the text and copy it.'; }
});
dialog.addEventListener('close', () => {
  highlight(null);                 // closing a stage returns the map to its overview
  quietFocus = true; opener?.focus({preventScroll: true}); quietFocus = false;
});

// ---------- Map mechanics ----------
const mobile = matchMedia('(max-width: 760px)');
let linear = mobile.matches, scale = 1, x = 0, y = 0, fitted = true, width = 0, height = 0, points = {}, selected = null;
tools.innerHTML = `<div class="map-controls" role="group" aria-label="View"><button type="button" data-tool="map">Map</button><button type="button" data-tool="linear">Linear</button></div>
  <button type="button" data-tool="motion">Pause motion</button>
  <button type="button" data-tool="reset">Reset view</button>
  <div class="map-controls" role="group" aria-label="Zoom"><button type="button" data-tool="out" aria-label="Zoom out">−</button><output aria-label="Zoom level"></output><button type="button" data-tool="in" aria-label="Zoom in">+</button><button type="button" data-tool="fit">Fit map</button></div>`;
const tool = k => $(`[data-tool="${k}"]`, tools);

function paint() { world.style.transform = `translate(${x}px,${y}px) scale(${scale})`; $('output', tools).value = Math.round(scale * 100) + '%'; }
function fit() {
  if (linear || !width) return;
  scale = Math.min((viewport.clientWidth - 16) / width, (viewport.clientHeight - 16) / height, 1.4);
  x = (viewport.clientWidth - width * scale) / 2; y = (viewport.clientHeight - height * scale) / 2; fitted = true; paint();
}
function zoom(f, px = viewport.clientWidth / 2, py = viewport.clientHeight / 2) {
  const next = Math.min(3, Math.max(.15, scale * f));
  x = px - (px - x) * next / scale; y = py - (py - y) * next / scale; scale = next; fitted = false; paint();
}
function reveal(el) {
  if (linear) return el.scrollIntoView({block: 'nearest'});
  const b = el.getBoundingClientRect(), f = viewport.getBoundingClientRect();
  if (b.left >= f.left && b.right <= f.right && b.top >= f.top && b.bottom <= f.bottom) return;
  x += f.left + (f.width - b.width) / 2 - b.left; y += f.top + (f.height - b.height) / 2 - b.top; fitted = false; paint();
}
function highlight(id) {
  selected = id;
  wires.classList.toggle('has-selection', !!id);
  nodes.forEach(n => n.classList.toggle('is-selected', n.dataset.id === id));
  wires.querySelectorAll('.edge').forEach(e => e.classList.toggle('relevant', e.dataset.from === id || e.dataset.to === id));
}
const svg = (tag, attrs, parent) => { const el = document.createElementNS(ns, tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); parent.append(el); return el; };

function route(a, b, from, to) {
  if (a.row === b.row) {
    if (b.col > a.col) return [[a.r, a.m], [b.x, b.m]];
    const lift = a.col - b.col > 2 ? 46 : 26;                     // loop back over the top
    return [[a.c - 34, a.y], [a.c - 34, a.y - lift], [b.c + 34, a.y - lift], [b.c + 34, b.y]];
  }
  if (a.col === b.col) return b.row > a.row ? [[a.c, a.b], [b.c, b.y]] : [[a.c, a.y], [b.c, b.b]];
  if (b.row > a.row) {                                              // down to the next lane
    const mid = a.b + ROW_GAP / 2 + (from === 'release' ? 14 : 0);
    const bx = b.c + (b.col < a.col ? 40 : -40);
    return [[a.c + (b.col < a.col ? -40 : 40), a.b], [a.c + (b.col < a.col ? -40 : 40), mid], [bx, mid], [bx, b.y]];
  }
  const mid = b.b + ROW_GAP / 2;
  return [[a.c, a.y], [a.c, mid], [b.c, mid], [b.c, b.b]];
}

function layout() {
  nodes.forEach(n => { n.style.height = ''; });
  if (linear) {
    const order = [...lanes].map(l => l.id).flatMap(l => stages.filter(s => s.lane === l).sort((a, b) => a.col - b.col));
    let i = 0;
    for (const l of lanes) {
      laneEls[lanes.indexOf(l)].style.order = i++;
      for (const s of order.filter(s => s.lane === l.id)) {
        entryEls.forEach(e => { if (e.dataset.to === s.id) e.style.order = i++; });
        nodes[byId[s.id].index].style.order = i++;
        branches.filter(b => b.dataset.from === s.id).forEach(b => { b.style.order = i++; });
      }
    }
    return;
  }
  const rowH = lanes.map(l => Math.max(...stages.filter(s => s.lane === l.id).map(s => nodes[byId[s.id].index].offsetHeight)));
  const rowY = rowH.map((_, r) => TOP + rowH.slice(0, r).reduce((t, h) => t + h + ROW_GAP, 0));
  points = {};
  stages.forEach((s, i) => {
    const row = laneOf(s.lane).row, px = LEFT + PITCH * s.col, py = rowY[row], h = rowH[row];
    Object.assign(nodes[i].style, {left: px + 'px', top: py + 'px', height: h + 'px'});
    points[s.id] = {row, col: s.col, x: px, y: py, c: px + CARD / 2, m: py + h / 2, r: px + CARD, b: py + h};
  });
  lanes.forEach((l, i) => {
    const firstCol = Math.min(...stages.filter(s => s.lane === l.id).map(s => s.col));
    Object.assign(laneEls[i].style, firstCol > 0
      ? {left: (LEFT + PITCH * firstCol - 16) + 'px', top: (rowY[l.row] + 8) + 'px', transform: 'translateX(-100%)'}   // right-aligned, left of a lane that starts later
      : {left: LEFT + 'px', top: (rowY[l.row] - (l.row === 0 ? 84 : ROW_GAP - 18)) + 'px'});
  });
  width = LEFT + PITCH * Math.max(...stages.map(s => s.col)) + CARD + 30;
  height = rowY.at(-1) + rowH.at(-1) + 30;
  wires.replaceChildren();
  for (const [from, to, label] of edges) {
    const a = points[from], b = points[to], p = route(a, b, from, to);
    const g = svg('g', {class: 'edge', 'data-from': from, 'data-to': to}, wires);
    const d = 'M' + p.map(v => v.join(' ')).join(' L');
    svg('path', {d, stroke: label ? '#b9a16f' : '#8996a6', 'stroke-width': 1.6, fill: 'none', 'stroke-dasharray': label ? '5 4' : 'none'}, g);
    svg('path', {class: 'route-flow', d, stroke: byId[from].accent, fill: 'none'}, g);
    const end = p.at(-1), prev = p.at(-2), angle = Math.atan2(end[1] - prev[1], end[0] - prev[0]) * 180 / Math.PI;
    svg('path', {d: 'M-9 -4 L-2 0 L-9 4', transform: `translate(${end.join(' ')}) rotate(${angle})`, stroke: byId[to].accent, fill: 'none', 'stroke-width': 2.5}, g);
    svg('circle', {cx: p[0][0], cy: p[0][1], r: 3.4, fill: byId[from].accent}, g);
    if (label) {
      let best = [p[0], p[1]];
      for (let k = 1; k < p.length; k++) if (Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]) > Math.hypot(best[1][0] - best[0][0], best[1][1] - best[0][1])) best = [p[k - 1], p[k]];
      const el = branches.find(br => br.dataset.from === from && br.dataset.to === to);
      const short = p.length === 2 && a.row === b.row;              // label between adjacent cards: lift it above the gap
      el.style.left = (best[0][0] + best[1][0]) / 2 + 'px';
      el.style.top = (short ? a.y - 16 : (best[0][1] + best[1][1]) / 2) + 'px';
    }
  }
  entryEls.forEach(el => {
    const t = points[el.dataset.to];
    Object.assign(el.style, {left: t.c + 'px', top: (t.b + 44) + 'px'});
    const g = svg('g', {class: 'edge', 'data-from': 'entry', 'data-to': el.dataset.to}, wires);
    svg('path', {d: `M${t.c} ${t.b + 30} L${t.c} ${t.b + 2}`, stroke: '#8996a6', 'stroke-width': 1.6, fill: 'none'}, g);
    svg('path', {d: 'M-9 -4 L-2 0 L-9 4', transform: `translate(${t.c} ${t.b + 2}) rotate(-90)`, stroke: byId[el.dataset.to].accent, fill: 'none', 'stroke-width': 2.5}, g);
  });
  Object.assign(world.style, {width: width + 'px', height: height + 'px'});
  wires.setAttribute('viewBox', `0 0 ${width} ${height}`);
  highlight(selected);
  if (fitted) fit();
}

function setMode(value) {
  linear = value;
  viewport.classList.toggle('linear', value);
  tool('map').setAttribute('aria-pressed', String(!value));
  tool('linear').setAttribute('aria-pressed', String(value));
  tool('fit').parentElement.hidden = value;
  tool('motion').hidden = value;
  layout();
}
tools.addEventListener('click', e => {
  const t = e.target.closest('[data-tool]')?.dataset.tool;
  if (t === 'map' || t === 'linear') setMode(t === 'linear');
  if (t === 'fit') fit();
  if (t === 'in' || t === 'out') zoom(t === 'in' ? 1.25 : .8);
  if (t === 'motion') { wires.classList.toggle('motion-paused'); tool('motion').textContent = wires.classList.contains('motion-paused') ? 'Resume motion' : 'Pause motion'; }
  if (t === 'reset') resetView();
});
function resetView() {
  highlight(null);
  wires.classList.remove('motion-paused');
  tool('motion').textContent = 'Pause motion';
  if (linear) viewport.scrollIntoView({block: 'start'}); else fit();
}
let drag, moved = 0;
viewport.addEventListener('pointerdown', e => {
  if (linear || e.button !== 0 || e.target.closest('button')) return;
  drag = {id: e.pointerId, dx: e.clientX - x, dy: e.clientY - y}; moved = 0;
  viewport.setPointerCapture(e.pointerId); viewport.classList.add('dragging');
});
viewport.addEventListener('pointermove', e => { if (drag?.id !== e.pointerId) return; moved += Math.abs(e.movementX) + Math.abs(e.movementY); x = e.clientX - drag.dx; y = e.clientY - drag.dy; fitted = false; paint(); });
viewport.addEventListener('lostpointercapture', () => { drag = null; viewport.classList.remove('dragging'); });
viewport.addEventListener('click', e => { if (!e.target.closest('button') && moved < 4) highlight(null); });   // click on empty map clears the selection
viewport.addEventListener('wheel', e => {
  if (linear || !(e.ctrlKey || e.metaKey)) return;
  e.preventDefault();
  const r = viewport.getBoundingClientRect();
  zoom(Math.exp(-Math.max(-100, Math.min(100, e.deltaY)) * .01), e.clientX - r.left, e.clientY - r.top);
}, {passive: false});
viewport.addEventListener('keydown', e => {
  if (linear || e.target !== viewport) return;
  const o = {ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60]}[e.key];
  if (o) { x += o[0]; y += o[1]; fitted = false; paint(); }
  else if (['+', '=', '-'].includes(e.key)) zoom(e.key === '-' ? .8 : 1.25);
  else if (e.key === 'Home') fit();
  else if (e.key === 'Escape') highlight(null);
  else return;
  e.preventDefault();
});
mobile.addEventListener('change', () => setMode(mobile.matches));
new ResizeObserver(() => { if (fitted) fit(); }).observe(viewport);
setMode(linear);
document.fonts.ready.then(layout);
const hash = location.hash.slice(1);
if (byId[hash]) openStage(hash);

// "How it runs on your computer" cards under the map.
const howTo = document.getElementById('how-it-runs');
if (howTo) howTo.innerHTML = `<h2>How it runs on your computer</h2><ol class="run-cards">${runtime.map((r, i) => `<li><span class="run-n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(r.title)}</h3><p>${esc(r.body)}</p></li>`).join('')}</ol>`;
