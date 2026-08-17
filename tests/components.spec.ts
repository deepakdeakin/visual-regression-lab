import { test, expect } from '../src/fixtures';

/**
 * Component-level baselines.
 *
 * A full-page snapshot tells you *something* changed; a component snapshot
 * tells you *what*. Both are kept deliberately: the page-level check catches
 * layout shifts between components, and these localise the failure once it
 * happens.
 */
const COMPONENTS = [
  { name: 'stat-tiles', testId: 'stat-tiles' },
  { name: 'trend-chart', testId: 'card-trend' },
  { name: 'outcomes-chart', testId: 'card-outcomes' },
  { name: 'duration-chart', testId: 'card-duration' },
  { name: 'flaky-table', testId: 'card-flaky' },
  { name: 'topbar', testId: 'topbar' },
];

for (const component of COMPONENTS) {
  test(`${component.name} matches its baseline`, async ({ dashboard }) => {
    const page = await dashboard('light');

    await expect(page.getByTestId(component.testId))
      .toHaveScreenshot(`${component.name}.png`);
  });
}

test('the flaky table is masked where content would legitimately change', async ({
  dashboard,
}) => {
  const page = await dashboard('light');

  /* Masking is for regions whose content is genuinely dynamic in production —
     a run timestamp, a build number. Masked areas are painted over before
     comparison, so the surrounding layout is still verified while the volatile
     content cannot cause a false failure.

     Here the failure-rate column stands in for that: the layout is checked,
     the numbers are not. Reaching for a mask to silence a *real* difference is
     the misuse this guards against. */
  await expect(page.getByTestId('card-flaky')).toHaveScreenshot('flaky-table-masked.png', {
    mask: [page.locator('[data-testid="table-flaky-body"] td:nth-child(3)')],
    maskColor: '#cccccc',
  });
});
