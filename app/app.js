/*
 * Dashboard rendering.
 *
 * Every value below is a fixed literal. There is no Date.now(), no
 * Math.random(), no network call and no entry animation — a visual regression
 * suite can only compare screenshots if the page renders identically every
 * time. Anything genuinely time-varying belongs behind a mask, not in the
 * baseline.
 */
(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  /** Pass rate for the last 14 nightly runs, oldest first. */
  const PASS_RATE_TREND = [
    { day: 'Jul 28', value: 91.2 },
    { day: 'Jul 29', value: 92.6 },
    { day: 'Jul 30', value: 90.4 },
    { day: 'Jul 31', value: 93.1 },
    { day: 'Aug 01', value: 94.0 },
    { day: 'Aug 02', value: 93.4 },
    { day: 'Aug 03', value: 95.2 },
    { day: 'Aug 04', value: 94.8 },
    { day: 'Aug 05', value: 92.9 },
    { day: 'Aug 06', value: 95.6 },
    { day: 'Aug 07', value: 96.1 },
    { day: 'Aug 08', value: 95.9 },
    { day: 'Aug 09', value: 96.8 },
    { day: 'Aug 10', value: 96.4 },
  ];

  /** Outcomes for the latest run. Passed / flaky / failed are statuses. */
  const OUTCOMES = [
    { suite: 'Checkout', passed: 268, flaky: 3, failed: 5 },
    { suite: 'Catalogue', passed: 244, flaky: 1, failed: 2 },
    { suite: 'Accounts', passed: 212, flaky: 2, failed: 9 },
    { suite: 'Payments', passed: 187, flaky: 1, failed: 4 },
    { suite: 'Search', passed: 156, flaky: 0, failed: 3 },
    { suite: 'Admin', passed: 172, flaky: 0, failed: 15 },
  ];

  const DURATIONS = [
    { suite: 'Checkout', minutes: 8.4 },
    { suite: 'Payments', minutes: 6.9 },
    { suite: 'Accounts', minutes: 5.2 },
    { suite: 'Admin', minutes: 4.1 },
    { suite: 'Catalogue', minutes: 3.3 },
    { suite: 'Search', minutes: 2.1 },
  ];

  const FLAKY_TESTS = [
    { test: 'checkout.spec.ts › applies a discount code', suite: 'Checkout', rate: '18%', status: 'critical' },
    { test: 'accounts.spec.ts › resets a password', suite: 'Accounts', rate: '12%', status: 'critical' },
    { test: 'checkout.spec.ts › splits a payment', suite: 'Checkout', rate: '9%', status: 'warning' },
    { test: 'payments.spec.ts › refunds an order', suite: 'Payments', rate: '7%', status: 'warning' },
    { test: 'accounts.spec.ts › merges duplicate profiles', suite: 'Accounts', rate: '6%', status: 'warning' },
    { test: 'catalogue.spec.ts › filters by availability', suite: 'Catalogue', rate: '4%', status: 'warning' },
    { test: 'checkout.spec.ts › restores an abandoned cart', suite: 'Checkout', rate: '3%', status: 'warning' },
  ];

  const STATUS = {
    good: { token: '--status-good', label: 'Passed' },
    warning: { token: '--status-warning', label: 'Flaky' },
    critical: { token: '--status-critical', label: 'Failed' },
  };

  function el(name, attrs, children) {
    const node = document.createElementNS(SVG_NS, name);

    Object.entries(attrs || {}).forEach(([key, value]) => {
      node.setAttribute(key, String(value));
    });

    (children || []).forEach((child) => node.appendChild(child));

    return node;
  }

  function text(content, attrs) {
    const node = el('text', attrs);
    node.textContent = content;

    return node;
  }

  function token(name) {
    return `var(${name})`;
  }

  /* ---------------------------------------------------------------- trend */

  function renderTrend(mount) {
    const width = 1080;
    const height = 260;
    const pad = { top: 18, right: 28, bottom: 30, left: 42 };

    const min = 88;
    const max = 100;
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const x = (i) => pad.left + (i / (PASS_RATE_TREND.length - 1)) * plotW;
    const y = (v) => pad.top + (1 - (v - min) / (max - min)) * plotH;

    const svg = el('svg', {
      class: 'chart',
      viewBox: `0 0 ${width} ${height}`,
      role: 'img',
      'aria-label': 'Line chart of pass rate over the last 14 nightly runs, rising from 91.2 to 96.4 percent',
    });

    // Recessive gridlines and y ticks.
    [88, 91, 94, 97, 100].forEach((value) => {
      svg.appendChild(el('line', {
        class: 'chart__grid-line',
        x1: pad.left, x2: width - pad.right, y1: y(value), y2: y(value),
      }));
      svg.appendChild(text(`${value}%`, {
        class: 'chart__tick', x: pad.left - 10, y: y(value) + 4, 'text-anchor': 'end',
      }));
    });

    const points = PASS_RATE_TREND.map((d, i) => [x(i), y(d.value)]);

    // Soft fill under the line, then the line itself.
    const areaPath =
      `M ${points[0][0]} ${pad.top + plotH} ` +
      points.map(([px, py]) => `L ${px} ${py}`).join(' ') +
      ` L ${points[points.length - 1][0]} ${pad.top + plotH} Z`;

    svg.appendChild(el('path', {
      d: areaPath,
      fill: token('--series-1-soft'),
      'fill-opacity': '0.38',
      stroke: 'none',
    }));

    svg.appendChild(el('path', {
      class: 'chart__series-line',
      d: `M ${points.map(([px, py]) => `${px} ${py}`).join(' L ')}`,
    }));

    // Selective labelling: first, last and the lowest point. A number on every
    // point would be noise, and the shape already carries the trend.
    const lowestIndex = PASS_RATE_TREND
      .reduce((lowest, d, i) => (d.value < PASS_RATE_TREND[lowest].value ? i : lowest), 0);
    const marked = new Set([0, PASS_RATE_TREND.length - 1, lowestIndex]);

    PASS_RATE_TREND.forEach((d, i) => {
      if (!marked.has(i)) {
        return;
      }

      svg.appendChild(el('circle', {
        class: 'chart__marker', cx: x(i), cy: y(d.value), r: 4.5,
      }));

      svg.appendChild(text(`${d.value}%`, {
        class: 'chart__point-label',
        x: x(i),
        y: y(d.value) - 12,
        'text-anchor': i === PASS_RATE_TREND.length - 1 ? 'end' : i === 0 ? 'start' : 'middle',
      }));
    });

    // x labels, thinned so they never collide.
    PASS_RATE_TREND.forEach((d, i) => {
      if (i % 3 !== 0 && i !== PASS_RATE_TREND.length - 1) {
        return;
      }

      svg.appendChild(text(d.day, {
        class: 'chart__tick',
        x: x(i),
        y: height - 10,
        'text-anchor': i === 0 ? 'start' : i === PASS_RATE_TREND.length - 1 ? 'end' : 'middle',
      }));
    });

    svg.appendChild(el('line', {
      class: 'chart__axis-line',
      x1: pad.left, x2: width - pad.right,
      y1: pad.top + plotH, y2: pad.top + plotH,
    }));

    mount.appendChild(svg);
  }

  /* ------------------------------------------------------------- outcomes */

  function renderOutcomes(mount) {
    const legend = document.createElement('ul');
    legend.className = 'legend';

    ['good', 'warning', 'critical'].forEach((key) => {
      const item = document.createElement('li');
      item.className = 'legend__item';

      const swatch = document.createElement('span');
      swatch.className = 'legend__swatch';
      swatch.style.background = token(STATUS[key].token);

      item.appendChild(swatch);
      item.appendChild(document.createTextNode(STATUS[key].label));
      legend.appendChild(item);
    });

    mount.appendChild(legend);

    const rowH = 30;
    const gap = 12;
    const width = 520;
    const labelW = 84;
    const height = OUTCOMES.length * (rowH + gap);

    const total = (d) => d.passed + d.flaky + d.failed;
    // Largest first, so the eye reads the ranking without hunting.
    const rows = [...OUTCOMES].sort((a, b) => total(b) - total(a));

    const maxTotal = Math.max(...rows.map(total));
    // Right margin reserved for the total label; without it the widest bar's
    // label renders outside the viewBox and is clipped.
    const plotW = width - labelW - 46;

    const svg = el('svg', {
      class: 'chart',
      viewBox: `0 0 ${width} ${height}`,
      role: 'img',
      'aria-label': 'Stacked bar chart of passed, flaky and failed tests for each suite',
    });

    rows.forEach((d, i) => {
      const top = i * (rowH + gap);

      svg.appendChild(text(d.suite, {
        class: 'chart__bar-label', x: 0, y: top + rowH / 2 + 4,
      }));

      const segments = [
        { value: d.passed, token: STATUS.good.token },
        { value: d.flaky, token: STATUS.warning.token },
        { value: d.failed, token: STATUS.critical.token },
      ].filter((s) => s.value > 0);

      let cursor = labelW;

      segments.forEach((segment, index) => {
        const segW = (segment.value / maxTotal) * plotW;
        const isFirst = index === 0;
        const isLast = index === segments.length - 1;

        // 4px rounded data-end on the outer edges only, so the stack reads as
        // one bar; a 2px surface gap keeps the segments legible.
        const r = 4;
        const w = Math.max(segW - (isLast ? 0 : 2), 1.5);

        svg.appendChild(el('path', {
          d: roundedRect(cursor, top, w, rowH, {
            tl: isFirst ? r : 0, bl: isFirst ? r : 0,
            tr: isLast ? r : 0, br: isLast ? r : 0,
          }),
          fill: token(segment.token),
        }));

        cursor += segW;
      });

      svg.appendChild(text(String(total(d)), {
        class: 'chart__value-label',
        x: labelW + ((total(d) / maxTotal) * plotW) + 8,
        y: top + rowH / 2 + 4,
      }));
    });

    mount.appendChild(svg);
  }

  /* ------------------------------------------------------------- duration */

  function renderDuration(mount) {
    const rowH = 26;
    const gap = 14;
    const width = 520;
    const labelW = 84;
    const height = DURATIONS.length * (rowH + gap);
    const maxMinutes = Math.max(...DURATIONS.map((d) => d.minutes));
    const plotW = width - labelW - 46;

    const svg = el('svg', {
      class: 'chart',
      viewBox: `0 0 ${width} ${height}`,
      role: 'img',
      'aria-label': 'Bar chart of wall-clock minutes for each suite, Checkout slowest at 8.4 minutes',
    });

    DURATIONS.forEach((d, i) => {
      const top = i * (rowH + gap);
      const barW = (d.minutes / maxMinutes) * plotW;

      svg.appendChild(text(d.suite, {
        class: 'chart__bar-label', x: 0, y: top + rowH / 2 + 4,
      }));

      svg.appendChild(el('path', {
        d: roundedRect(labelW, top, barW, rowH, { tl: 0, bl: 0, tr: 4, br: 4 }),
        fill: token('--series-1'),
      }));

      svg.appendChild(text(`${d.minutes.toFixed(1)}m`, {
        class: 'chart__value-label', x: labelW + barW + 8, y: top + rowH / 2 + 4,
      }));
    });

    mount.appendChild(svg);
  }

  /** Rectangle path with per-corner radii. */
  function roundedRect(x, y, w, h, r) {
    const tl = Math.min(r.tl, h / 2, w);
    const tr = Math.min(r.tr, h / 2, w);
    const br = Math.min(r.br, h / 2, w);
    const bl = Math.min(r.bl, h / 2, w);

    return [
      `M ${x + tl} ${y}`,
      `H ${x + w - tr}`,
      tr ? `A ${tr} ${tr} 0 0 1 ${x + w} ${y + tr}` : '',
      `V ${y + h - br}`,
      br ? `A ${br} ${br} 0 0 1 ${x + w - br} ${y + h}` : '',
      `H ${x + bl}`,
      bl ? `A ${bl} ${bl} 0 0 1 ${x} ${y + h - bl}` : '',
      `V ${y + tl}`,
      tl ? `A ${tl} ${tl} 0 0 1 ${x + tl} ${y}` : '',
      'Z',
    ].filter(Boolean).join(' ');
  }

  /* ---------------------------------------------------------------- table */

  function renderFlakyTable(tbody) {
    FLAKY_TESTS.forEach((row) => {
      const tr = document.createElement('tr');

      const testCell = document.createElement('td');
      testCell.className = 'table__test';
      testCell.textContent = row.test;

      const suiteCell = document.createElement('td');
      suiteCell.textContent = row.suite;

      const rateCell = document.createElement('td');
      rateCell.className = 'table__num';
      rateCell.textContent = row.rate;

      const statusCell = document.createElement('td');
      const pill = document.createElement('span');
      pill.className = 'pill';

      const dot = document.createElement('span');
      dot.className = 'pill__dot';
      dot.style.background = token(STATUS[row.status].token);

      pill.appendChild(dot);
      // The word is what carries the meaning; the dot only reinforces it.
      pill.appendChild(document.createTextNode(
        row.status === 'critical' ? 'Quarantine' : 'Monitor'));
      statusCell.appendChild(pill);

      tr.append(testCell, suiteCell, rateCell, statusCell);
      tbody.appendChild(tr);
    });
  }

  /* ---------------------------------------------------------------- theme */

  function wireThemeToggle() {
    const button = document.querySelector('[data-testid="theme-toggle"]');

    button.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark'
        ? 'light'
        : 'dark';

      document.documentElement.setAttribute('data-theme', next);
      button.setAttribute('aria-label',
        next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    });
  }

  renderTrend(document.querySelector('[data-testid="chart-trend"]'));
  renderOutcomes(document.querySelector('[data-testid="chart-outcomes"]'));
  renderDuration(document.querySelector('[data-testid="chart-duration"]'));
  renderFlakyTable(document.querySelector('[data-testid="table-flaky-body"]'));
  wireThemeToggle();

  // Signals to the test suite that rendering is complete — more reliable than
  // waiting on a network-idle heuristic for a page with no network activity.
  document.body.setAttribute('data-render-complete', 'true');
}());
