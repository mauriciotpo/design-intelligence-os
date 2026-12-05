const app = document.querySelector('#app');
const live = document.querySelector('#live');
const days = 86_400_000;
const stages = [
  ['design', 'Design delivery'],
  ['commitment', 'Original commitment'],
  ['engineering', 'Engineering delivery'],
  ['forecast', 'Current forecast'],
  ['release', 'Verified release'],
];
const statusLabels = {
  verified: 'Verified As-Is',
  forecast: 'Forecast',
  approved: 'Approved To-Be',
  experimental: 'Experimental',
};
const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
const markerDateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const icons = {
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  link: 'M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2m3 5a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2',
  calendar: 'M7 3v4m10-4v4M4 10h16M4 5h16v15H4z',
};

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value != null) node.setAttribute(key, value);
  }
  node.append(...children.flat());
  return node;
}

function icon(name) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '18');
  svg.setAttribute('height', '18');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', icons[name]);
  for (const [key, value] of Object.entries({ fill: 'none', stroke: 'currentColor', 'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) {
    path.setAttribute(key, value);
  }
  svg.append(path);
  return svg;
}

function parseDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const time = Date.parse(value);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value ? time : null;
}

function dateLabel(value) {
  const time = parseDate(value);
  return time === null ? 'Not recorded' : dateFormat.format(time);
}

function readPin() {
  const query = new URLSearchParams(location.search);
  return {
    snapshotId: query.get('snapshot') ?? query.get('snapshotId') ?? undefined,
    route: query.get('route') ?? undefined,
    featureId: query.get('feature') ?? query.get('featureId') ?? undefined,
  };
}

function permalink({ snapshotId, route, featureId }) {
  const params = new URLSearchParams();
  if (snapshotId != null) params.set('snapshot', snapshotId);
  if (route) params.set('route', route);
  if (featureId) params.set('feature', featureId);
  return params.size ? `?${params}` : location.pathname;
}

function timelineFor(features) {
  const dates = features.flatMap(feature => stages.map(([id]) => parseDate(feature.milestones?.[id])))
    .filter(date => date !== null);
  if (!dates.length) return null;
  const low = new Date(Math.min(...dates));
  const high = new Date(Math.max(...dates));
  const start = Date.UTC(low.getUTCFullYear(), low.getUTCMonth());
  const end = Date.UTC(high.getUTCFullYear(), high.getUTCMonth() + 1);
  const position = date => 100 * (date - start) / (end - start);
  const months = [];
  for (let cursor = start; cursor < end;) {
    const date = new Date(cursor);
    const next = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1);
    months.push({ title: monthFormat.format(cursor), width: position(next) - position(cursor) });
    cursor = next;
  }
  return { months, position: date => position(date + days / 2) };
}

function dashboard(data, projectView) {
  const defaultId = data.defaultSnapshot ?? data.snapshots.find(s => s.status === 'verified')?.id ?? data.snapshots[0]?.id;
  const byId = new Map(data.snapshots.map(snapshot => [snapshot.id, snapshot]));
  const quarters = [...new Set(data.snapshots.map(s => s.quarter))].sort();
  const revisions = new Map(data.features.map(feature => [`${feature.id}@${feature.version}`, feature]));
  const byFeatureId = new Map(data.features.filter(feature => feature.version == null).map(feature => [feature.id, feature]));
  let current;
  let announceTimer;

  function announce(message) {
    clearTimeout(announceTimer);
    live.textContent = '';
    if (message) announceTimer = setTimeout(() => { live.textContent = message; }, 25);
  }

  function go(pin, focus, event) {
    if (event && (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    event?.preventDefault();
    render(pin, { push: true, focus });
  }

  function link(label, pin, attrs = {}, focus, ...extra) {
    const node = el('a', { ...attrs, href: permalink(pin) }, label, ...extra);
    node.addEventListener('click', event => go(pin, focus, event));
    return node;
  }

  function select(id, label, options, value, onChange) {
    const control = el('select', { id }, options.map(([key, text]) => el('option', { value: key }, text)));
    control.value = value;
    control.addEventListener('change', () => onChange(control.value));
    return el('div', { class: 'field' }, el('label', { for: id }, label), control);
  }

  function render(pin, { push = false, focus } = {}) {
    const snapshotId = pin.snapshotId ?? defaultId;
    if (!byId.has(snapshotId)) {
      const recoveryLink = link('Open the default snapshot', { snapshotId: defaultId }, { class: 'button primary' }, 'view-quarter', icon('right'));
      app.replaceChildren(el('section', { class: 'panel recovery', 'aria-labelledby': 'recovery-title' },
        el('h2', { id: 'recovery-title', tabindex: '-1' }, 'Snapshot not found'),
        el('p', {}, 'This link points to a snapshot that is not in this local fixture. No other version has been substituted.'),
        el('p', {}, el('code', {}, snapshotId || '(empty snapshot ID)')),
        recoveryLink));
      if (focus) document.querySelector('#recovery-title').focus();
      announce('Snapshot not found. The default snapshot is available as a separate link.');
      return;
    }

    const { snapshot, route, feature, announcements, changes } = projectView(data, { ...pin, snapshotId });
    const previous = current;
    current = { snapshotId: snapshot.id, route: route.id, featureId: feature?.id };
    const exactUrl = new URL(permalink(current), location.href);
    if (exactUrl.href !== location.href) history[push ? 'pushState' : 'replaceState']({}, '', exactUrl);
    const rows = Object.entries(snapshot.versions)
      .map(([id, version]) => revisions.get(`${id}@${version}`) ?? byFeatureId.get(id))
      .filter(Boolean);
    const routeIndex = snapshot.routes.findIndex(page => page.id === route.id);
    const inQuarter = snapshot.quarter;
    const preservePin = id => ({ ...current, snapshotId: id });
    const quarterDefault = quarter => byId.get(defaultId)?.quarter === quarter ? defaultId
      : data.snapshots.findLast(s => s.quarter === quarter)?.id;
    const scrollBefore = document.querySelector('.chart-scroll')?.scrollLeft ?? 0;
    const copy = el('button', { type: 'button', class: 'button', id: 'copy-link' }, icon('link'), 'Copy permalink');
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(exactUrl.href);
        copy.replaceChildren(icon('link'), 'Link copied');
        announce('Permalink copied.');
      } catch {
        copy.replaceChildren(icon('link'), 'Copy the address bar');
        announce('Could not access the clipboard. Copy the permalink from the address bar.');
      }
    });

    const controls = el('section', { class: 'view-controls', 'aria-label': 'Snapshot controls' },
      select('view-quarter', 'Fiscal quarter', quarters.map(q => [q, q]), inQuarter,
        quarter => go(preservePin(quarterDefault(quarter)), 'view-quarter')),
      select('view-snapshot', 'Snapshot', data.snapshots.filter(s => s.quarter === inQuarter).map(s => [s.id, s.id]), snapshot.id,
        id => go(preservePin(id), 'view-snapshot')),
      el('div', { class: 'field status-field' }, el('span', { class: 'field-label' }, 'Snapshot status'),
        el('span', { class: 'status', 'data-status': snapshot.status }, statusLabels[snapshot.status] ?? snapshot.status)),
      copy);

    const other = data.snapshots.findLast(s => s.quarter !== inQuarter && Object.keys(s.versions).length);
    const scale = timelineFor(rows);
    const legend = el('ul', { class: 'legend', 'aria-label': 'Milestone legend' },
      stages.map(([id, label]) => el('li', {}, el('span', { class: `symbol ${id}`, 'aria-hidden': 'true' }), label)));
    const chart = buildChart(scale, rows, feature);
    const roadmap = el('section', { class: 'panel roadmap', 'aria-labelledby': 'roadmap-title' },
      el('div', { class: 'panel-head' },
        el('div', {}, el('h2', { id: 'roadmap-title' }, 'Delivery roadmap'),
          el('p', {}, 'Milestone dates are shown separately from the snapshot status.')),
        el('span', { class: 'count' }, `${rows.length} ${rows.length === 1 ? 'feature' : 'features'}`)),
      rows.length ? [legend, chart] : el('div', { class: 'empty' }, icon('calendar'),
        el('div', {}, el('h3', {}, 'No features in this snapshot'),
          el('p', {}, 'The full product journey is still available below.'),
          ...(other ? [link(`View ${other.quarter} roadmap`, preservePin(quarterDefault(other.quarter)), { class: 'text-link' }, 'view-quarter', icon('right'))] : []))));

    function buildChart(scale, rows, selected) {
      if (!rows.length) return '';
      const rowLink = row => link(row.title, { ...current, featureId: row.id },
        { class: 'feature-link', 'aria-current': selected?.id === row.id ? 'true' : null },
        'feature-title', icon('right'));
      if (!scale) return el('div', { class: 'undated' },
        el('p', {}, 'No milestone dates are recorded for these features.'),
        el('ul', {}, rows.map(row => el('li', {}, rowLink(row)))));
      const monthCells = (className, withLabels = false) => el('div', { class: className, 'aria-hidden': 'true' },
        scale.months.map(month => el('div', { style: `width:${month.width}%` }, withLabels ? month.title : '')));
      const table = el('table', { class: 'chart', style: `--axis-min:${Math.max(26, scale.months.length * 5)}rem` },
        el('caption', { class: 'sr-only' }, 'Feature roadmap by calendar date. Select a feature to inspect its milestone dates.'),
        el('thead', {}, el('tr', {},
          el('th', { scope: 'col' }, 'Feature'),
          el('th', { scope: 'col' }, el('span', { class: 'sr-only' }, 'Milestone dates'), monthCells('months', true)))),
        el('tbody', {}, rows.map(row => el('tr', { class: selected?.id === row.id ? 'selected' : null },
          el('th', { scope: 'row' }, rowLink(row)),
          el('td', {}, el('div', { class: 'plot' }, monthCells('month-grid'),
            stages.map(([id, label], index) => {
              const time = parseDate(row.milestones?.[id]);
              return time === null ? '' : el('span', {
                class: scale.position(time) > 85 ? 'marker reverse' : 'marker',
                style: `--x:${scale.position(time)}%;--lane:${index}`,
                title: `${label}: ${dateLabel(row.milestones[id])}`,
                'aria-hidden': 'true',
              }, el('span', { class: `symbol ${id}` }), el('span', { class: 'marker-date' }, markerDateFormat.format(time)));
            })),
          el('span', { class: 'sr-only' }, stages.map(([id, label]) => `${label}: ${dateLabel(row.milestones?.[id])}`).join('. ')))))));
      return el('div', { class: 'chart-scroll', tabindex: '0', role: 'region', 'aria-label': 'Scrollable delivery timeline' }, table);
    }

    function recordExtras(feature) {
      const kpis = (feature.kpis ?? []).filter(kpi => kpi?.name);
      const artifacts = [
        ['PRD', feature.prd ?? feature.prdLinks],
        ['Research', feature.researchLinks ?? feature.research],
        ['Decision record', feature.decisionLinks ?? feature.decisions],
        ['Private functional preview', feature.preview],
        ['Video', feature.video],
      ].flatMap(([label, items]) => (Array.isArray(items) ? items : [items]).flatMap(item => {
        const href = typeof item === 'string' ? item : item?.url ?? item?.href;
        if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return [];
        try {
          return [el('li', {}, el('a', { href: new URL(href).href }, item?.title ?? item?.label ?? label))];
        } catch {
          return [];
        }
      }));
      if (!kpis.length && !artifacts.length) return '';
      return el('div', { class: 'record-extras' },
        ...(kpis.length ? [el('section', { 'aria-labelledby': 'metrics-title' }, el('h3', { id: 'metrics-title' }, 'KPIs'),
          el('ul', { class: 'metrics' }, kpis.map(kpi => el('li', {}, el('strong', {}, kpi.name),
            el('dl', {}, [['Baseline', kpi.baseline], ['Target', kpi.target], ['Observed', kpi.observed]]
              .map(([label, value]) => el('div', {}, el('dt', {}, label), el('dd', {},
                typeof value === 'string' || typeof value === 'number' ? String(value) : label === 'Observed' ? 'Not measured' : 'Not recorded'))))))))] : []),
        ...(artifacts.length ? [el('section', { 'aria-labelledby': 'references-title' },
          el('h3', { id: 'references-title' }, 'Feature references'), el('ul', {}, artifacts))] : []));
    }

    const details = feature ? el('section', { class: 'panel feature-detail', 'aria-labelledby': 'feature-title' },
      el('div', { class: 'panel-head' }, el('div', {},
        el('h2', { id: 'feature-title', tabindex: '-1' }, feature.title),
        el('p', {}, feature.problem)),
      link('Show all features', { ...current, featureId: undefined }, { class: 'button' }, 'roadmap-title')),
      el('dl', { class: 'milestones' }, stages.map(([id, label]) => {
        const date = feature.milestones?.[id];
        const source = feature.milestoneEvidence?.[id]?.source;
        return el('div', {}, el('dt', {}, el('span', { class: `symbol ${id}`, 'aria-hidden': 'true' }), label),
          el('dd', {}, parseDate(date) === null ? 'Not recorded' : el('time', { datetime: date }, dateLabel(date)),
            ...(parseDate(date) !== null && typeof source === 'string' ? [el('span', { class: 'evidence' }, 'Source: ', source)] : [])));
      })), recordExtras(feature)) : '';

    const routeById = new Map(snapshot.routes.map(page => [page.id, page]));
    const changeList = changes.length ? el('ul', { class: 'changes' }, changes.map(({ route: id, change }) => {
      const page = routeById.get(id);
      return el('li', { class: id === route.id ? 'here' : null },
        page ? link(page.title, { ...current, route: id }, {}, 'route-title') : el('strong', {}, id),
        ...(id === route.id ? [el('span', { class: 'current-note' }, 'Current step')] : []),
        el('p', {}, change));
    })) : el('p', {}, 'No feature changes are recorded for this snapshot.');
    const stepLink = (page, label, direction) => page
      ? link(label, { ...current, route: page.id }, { class: 'button', 'aria-label': `${label}: ${page.title}` }, 'route-title', icon(direction))
      : el('button', { type: 'button', class: 'button', disabled: '' }, label, icon(direction));
    const journey = el('section', { class: 'panel journey', 'aria-labelledby': 'journey-title' },
      el('div', { class: 'panel-head' }, el('div', {},
        el('h2', { id: 'journey-title' }, 'Product journey'),
        el('p', {}, 'Follow the steps in order or open any step directly.'))),
      el('div', { class: 'journey-grid' },
        el('nav', { class: 'route-nav', 'aria-label': 'All journey steps' },
          el('ol', {}, snapshot.routes.map((page, index) => el('li', {}, link(
            el('span', { class: 'step-number' }, String(index + 1)),
            { ...current, route: page.id }, {
              class: 'step-link',
              'aria-current': page.id === route.id ? 'page' : null,
            }, 'route-title', el('span', {}, page.title), icon('right')))))),
        el('div', { class: 'journey-page' },
          el('p', { class: 'step-count' }, `Step ${routeIndex + 1} of ${snapshot.routes.length}`),
          el('h3', { id: 'route-title', tabindex: '-1' }, route.title),
          el('p', { class: 'route-body' }, route.body),
          ...(route.links.length ? [el('div', { class: 'route-actions' }, el('p', {}, 'Links from this step'),
            el('ul', {}, route.links.map(id => link(routeById.get(id)?.title ?? id, { ...current, route: id },
              { class: 'text-link' }, 'route-title', icon('right'))).map(a => el('li', {}, a))))] : []),
          el('nav', { class: 'pager', 'aria-label': 'Guided journey' },
            stepLink(snapshot.routes[routeIndex - 1], 'Previous', 'left'),
            stepLink(snapshot.routes[routeIndex + 1], 'Next', 'right')))),
      el('section', { class: 'change-section', 'aria-labelledby': 'change-title' },
        el('h3', { id: 'change-title' }, 'What changed'),
        el('p', {}, feature ? `Touchpoints for ${feature.title}. The full journey remains available.` : 'Touchpoints across all features in this snapshot.'),
        changeList));

    const notices = announcements.length ? el('ul', { class: 'notice', 'aria-label': 'Selection updates' },
      announcements.map(message => el('li', {}, message))) : '';
    const metadata = el('details', { class: 'metadata' }, el('summary', {}, 'Snapshot provenance'),
      el('dl', {}, [['Market', snapshot.market], ['Baseline', snapshot.baseline], ['Parent snapshot', snapshot.parent], ['Evidence', snapshot.evidence]]
        .filter(([, value]) => typeof value === 'string').map(([label, value]) => el('div', {}, el('dt', {}, label), el('dd', {}, value)))));

    app.replaceChildren(controls, notices, roadmap, details, journey, metadata);
    if (previous?.snapshotId === current.snapshotId) {
      const scroller = document.querySelector('.chart-scroll');
      if (scroller) scroller.scrollLeft = scrollBefore;
    }
    const focusTarget = focus && document.getElementById(focus);
    if (focusTarget) {
      if (!focusTarget.matches('select')) focusTarget.setAttribute('tabindex', '-1');
      focusTarget.focus({ preventScroll: focus === 'view-quarter' || focus === 'view-snapshot' });
    }
    announce(announcements.join(' '));
  }

  window.addEventListener('popstate', () => render(readPin(), { focus: 'route-title' }));
  render(readPin());
}

try {
  const { sample, projectView } = await import('../../src/leadership.mjs');
  dashboard(sample, projectView);
} catch (error) {
  console.error(error);
  app.replaceChildren(el('section', { class: 'panel recovery', 'aria-labelledby': 'load-title' },
    el('h2', { id: 'load-title' }, 'Could not load the preview'),
    el('p', {}, 'Check that the leadership fixture is present, start the local preview server, then reload this page.')));
}
