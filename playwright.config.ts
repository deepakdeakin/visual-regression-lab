import { defineConfig, devices } from '@playwright/test';

const PORT = Number.parseInt(process.env.APP_PORT ?? '4173', 10);
const BASE_URL = process.env.BASE_URL ?? `http://127.0.0.1:${PORT}`;

/**
 * Visual regression configuration.
 *
 * The whole discipline rests on one property: the same input must produce the
 * same pixels. Everything below exists to remove a source of variation.
 */
export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,

  /* No retries. A visual test that passes on retry is not flaky — it is
     comparing against a baseline that does not describe the page, and hiding
     that behind a retry is how a suite stops meaning anything. */
  retries: 0,
  workers: process.env.CI ? 2 : undefined,

  timeout: 30_000,

  reporter: process.env.CI
    ? [['blob'], ['github'], ['list']]
    : [['html', { open: 'never' }], ['list']],

  /* Baselines are grouped by project, and {platform} is kept deliberately.
     Committed baselines are Linux-only, produced in the Playwright container
     (see `npm test`), because font rasterisation differs between operating
     systems — the same page on macOS and Linux differs by thousands of pixels,
     which is a property of the renderer, not a regression.

     Keeping the platform in the path means a run on a developer's own machine
     can never silently overwrite the Linux baselines that CI compares against. */
  snapshotPathTemplate:
    '{testDir}/__screenshots__/{projectName}/{testFilePath}/{arg}-{platform}{ext}',

  expect: {
    timeout: 10_000,
    toHaveScreenshot: {
      /* A small tolerance absorbs sub-pixel antialiasing differences without
         letting a real change through. maxDiffPixels is the guard that matters:
         a two-pixel shift is noise, a moved button is not. */
      threshold: 0.15,
      maxDiffPixels: 120,

      /* Freezes CSS animations and transitions at their end state. Without it
         a screenshot can land mid-transition and differ run to run. */
      animations: 'disabled',

      /* Compare in CSS pixels so a change in device scale factor does not
         invalidate every baseline. */
      scale: 'css',

      /* The blinking text caret is a genuine source of one-pixel diffs. */
      caret: 'hide',
    },
  },

  use: {
    baseURL: BASE_URL,
    /* Pinned rather than inherited from the host display. */
    deviceScaleFactor: 1,
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } },
    },
    {
      name: 'tablet',
      use: { ...devices['Desktop Chrome'], viewport: { width: 834, height: 1112 } },
    },
    {
      name: 'mobile',
      use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 } },
    },
  ],

  webServer: {
    command: 'node scripts/serve.mjs',
    url: `${BASE_URL}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 10_000,
    env: {
      APP_PORT: String(PORT),
      /* Set to "1" to serve a deliberately broken stylesheet — see
         `npm run demo:regression` and the README. */
      INJECT_REGRESSION: process.env.INJECT_REGRESSION ?? '',
    },
  },
});
