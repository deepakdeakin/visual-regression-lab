import { test, expect, type Theme } from '../src/fixtures';

/**
 * Full-page baselines, in both themes.
 *
 * These catch layout regressions no assertion would think to look for — a card
 * that reflows, a grid that collapses one breakpoint early, a shadow that
 * changes the rhythm of the page.
 */
const THEMES: Theme[] = ['light', 'dark'];

for (const theme of THEMES) {
  test(`dashboard renders correctly in ${theme} mode`, async ({ dashboard }) => {
    const page = await dashboard(theme);

    await expect(page).toHaveScreenshot(`dashboard-${theme}.png`, {
      fullPage: true,
    });
  });
}
