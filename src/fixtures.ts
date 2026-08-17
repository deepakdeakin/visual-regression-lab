import { test as base, expect, type Page } from '@playwright/test';

export type Theme = 'light' | 'dark';

interface Fixtures {
  /**
   * Loads the dashboard, waits for rendering to finish, and applies the theme.
   * Every visual test starts here so no spec can forget a stabilisation step.
   */
  dashboard: (theme?: Theme) => Promise<Page>;
}

/**
 * Removes the things that make two screenshots of the same page differ.
 *
 * Playwright's `animations: 'disabled'` covers CSS animations and transitions.
 * The rest are application-level: smooth scrolling can leave the page a few
 * pixels off, and a visible caret is a real one-pixel diff.
 */
const STABILISE_CSS = `
  *, *::before, *::after {
    transition: none !important;
    animation: none !important;
    scroll-behavior: auto !important;
  }
  html { scroll-behavior: auto !important; }
`;

export const test = base.extend<Fixtures>({
  dashboard: async ({ page }, use) => {
    await use(async (theme: Theme = 'light') => {
      await page.goto('/');

      /* The app sets this attribute as the last statement of its render. It is
         a deliberate, explicit signal — far more reliable than networkidle on a
         page that makes no network requests after load. */
      await page.waitForSelector('body[data-render-complete="true"]');

      await page.emulateMedia({ colorScheme: theme });
      await page.evaluate(
        (value) => document.documentElement.setAttribute('data-theme', value),
        theme,
      );

      await page.addStyleTag({ content: STABILISE_CSS });

      /* Web fonts are a classic source of a first-run-only diff: the baseline
         captures the fallback face, the next run captures the loaded one. */
      await page.evaluate(() => document.fonts.ready);

      return page;
    });
  },
});

export { expect };
