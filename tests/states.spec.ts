import { test, expect } from '../src/fixtures';

/**
 * Interactive states.
 *
 * Hover and focus styles are where visual regressions hide: nothing in a
 * functional test asserts that a focus ring is still visible, and losing one is
 * an accessibility regression as much as a visual one.
 */

test('the theme toggle shows a focus ring when focused', async ({ dashboard }) => {
  const page = await dashboard('light');
  const toggle = page.getByTestId('theme-toggle');

  await toggle.focus();

  await expect(toggle).toHaveScreenshot('theme-toggle-focused.png');
});

test('the selected range option is visually distinct', async ({ dashboard }) => {
  const page = await dashboard('light');

  await expect(page.getByTestId('range-filter'))
    .toHaveScreenshot('range-filter-selected.png');
});

test('toggling the theme repaints the whole page', async ({ dashboard }) => {
  const page = await dashboard('light');

  await page.getByTestId('theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await expect(page.getByTestId('stat-tiles'))
    .toHaveScreenshot('stat-tiles-after-toggle.png');
});
