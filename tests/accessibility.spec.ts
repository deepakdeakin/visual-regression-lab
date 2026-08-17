import { test, expect } from '../src/fixtures';

/**
 * Checks that hold the design-system rules the charts were built against.
 *
 * These are assertions rather than screenshots on purpose: "the legend exists"
 * and "status is not conveyed by colour alone" are structural facts, and a
 * pixel comparison would flag them for the wrong reasons.
 */

test('every chart carries a text alternative', async ({ dashboard }) => {
  const page = await dashboard('light');

  const charts = page.locator('svg.chart');
  await expect(charts).toHaveCount(3);

  for (const chart of await charts.all()) {
    await expect(chart).toHaveAttribute('role', 'img');

    const label = await chart.getAttribute('aria-label');
    expect(label, 'each chart needs a description, not just a title').toBeTruthy();
    expect(label!.length).toBeGreaterThan(20);
  }
});

test('the multi-series chart has a legend', async ({ dashboard }) => {
  const page = await dashboard('light');

  // Three statuses share one stack, so identity cannot rest on colour alone.
  const legendItems = page.locator('[data-testid="card-outcomes"] .legend__item');
  await expect(legendItems).toHaveCount(3);
  await expect(legendItems).toHaveText(['Passed', 'Flaky', 'Failed']);
});

test('status pills pair their colour with a word', async ({ dashboard }) => {
  const page = await dashboard('light');

  const pills = page.locator('[data-testid="table-flaky-body"] .pill');
  await expect(pills).toHaveCount(7);

  for (const pill of await pills.all()) {
    const label = (await pill.innerText()).trim();
    expect(['Quarantine', 'Monitor']).toContain(label);
  }
});

test('the single-series chart has no redundant legend', async ({ dashboard }) => {
  const page = await dashboard('light');

  // One series — the title names it, so a legend box would be noise.
  await expect(page.locator('[data-testid="card-trend"] .legend')).toHaveCount(0);
});
