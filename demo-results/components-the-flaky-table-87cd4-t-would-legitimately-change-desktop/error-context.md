# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: components.spec.ts >> the flaky table is masked where content would legitimately change
- Location: tests/components.spec.ts:29:5

# Error details

```
Error: expect(locator).toHaveScreenshot(expected) failed

Locator: getByTestId('card-flaky')
  Expected an image 1124px by 424px, received 1124px by 423px. 3808 pixels (ratio 0.01 of all image pixels) are different.

  Snapshot: flaky-table-masked.png

Call log:
  - Expect "toHaveScreenshot(flaky-table-masked.png)" with timeout 10000ms
    - verifying given screenshot expectation
  - waiting for getByTestId('card-flaky')
    - locator resolved to <section class="card card--wide" data-testid="card-flaky">…</section>
  - taking element screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - attempting scroll into view action
    - waiting for element to be stable
  - Expected an image 1124px by 424px, received 1124px by 423px. 3808 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - waiting for getByTestId('card-flaky')
    - locator resolved to <section class="card card--wide" data-testid="card-flaky">…</section>
  - taking element screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - attempting scroll into view action
    - waiting for element to be stable
  - captured a stable screenshot
  - Expected an image 1124px by 424px, received 1124px by 423px. 3808 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e8]:
      - heading "QA Metrics" [level=1] [ref=e9]
      - paragraph [ref=e10]: Release 4.12 · nightly regression
    - generic [ref=e11]:
      - group "Time range" [ref=e12]:
        - button "7d" [ref=e13] [cursor=pointer]
        - button "14d" [pressed] [ref=e14] [cursor=pointer]
        - button "30d" [ref=e15] [cursor=pointer]
      - button "Switch to dark theme" [ref=e16] [cursor=pointer]
  - main [ref=e20]:
    - region "Headline metrics" [ref=e21]:
      - article [ref=e22]:
        - paragraph [ref=e23]: Pass rate
        - paragraph [ref=e24]: 96.4%
        - paragraph [ref=e25]: 1.8 pts vs last release
      - article [ref=e28]:
        - paragraph [ref=e29]: Tests executed
        - paragraph [ref=e30]: 1,284
        - paragraph [ref=e31]: across 6 suites
      - article [ref=e32]:
        - paragraph [ref=e33]: Median duration
        - paragraph [ref=e34]: 4m 12s
        - paragraph [ref=e35]: 4 shards, in parallel
      - article [ref=e36]:
        - paragraph [ref=e37]: Flaky tests
        - paragraph [ref=e38]: "7"
        - paragraph [ref=e39]: passed only on retry
    - generic [ref=e43]:
      - generic [ref=e44]:
        - generic [ref=e46]:
          - heading "Pass rate, last 14 nightly runs" [level=2] [ref=e47]
          - paragraph [ref=e48]: Percentage of tests passing on the first attempt
        - img "Line chart of pass rate over the last 14 nightly runs, rising from 91.2 to 96.4 percent" [ref=e50]:
          - generic [ref=e51]: 88%
          - generic [ref=e52]: 91%
          - generic [ref=e53]: 94%
          - generic [ref=e54]: 97%
          - generic [ref=e55]: 100%
          - generic [ref=e59]: 91.2%
          - generic [ref=e61]: 90.4%
          - generic [ref=e63]: 96.4%
          - generic [ref=e64]: Jul 28
          - generic [ref=e65]: Jul 31
          - generic [ref=e66]: Aug 03
          - generic [ref=e67]: Aug 06
          - generic [ref=e68]: Aug 09
          - generic [ref=e69]: Aug 10
      - generic [ref=e70]:
        - generic [ref=e72]:
          - heading "Outcomes by suite" [level=2] [ref=e73]
          - paragraph [ref=e74]: Latest nightly run
        - generic [ref=e75]:
          - list [ref=e76]:
            - listitem [ref=e77]: Passed
            - listitem [ref=e79]: Flaky
            - listitem [ref=e81]: Failed
          - img "Stacked bar chart of passed, flaky and failed tests for each suite" [ref=e83]:
            - generic [ref=e84]: Checkout
            - generic [ref=e88]: "276"
            - generic [ref=e89]: Catalogue
            - generic [ref=e93]: "247"
            - generic [ref=e94]: Accounts
            - generic [ref=e98]: "223"
            - generic [ref=e99]: Payments
            - generic [ref=e103]: "192"
            - generic [ref=e104]: Admin
            - generic [ref=e107]: "187"
            - generic [ref=e108]: Search
            - generic [ref=e111]: "159"
      - generic [ref=e112]:
        - generic [ref=e114]:
          - heading "Slowest suites" [level=2] [ref=e115]
          - paragraph [ref=e116]: Wall-clock minutes, latest run
        - img "Bar chart of wall-clock minutes for each suite, Checkout slowest at 8.4 minutes" [ref=e118]:
          - generic [ref=e119]: Checkout
          - generic [ref=e121]: 8.4m
          - generic [ref=e122]: Payments
          - generic [ref=e124]: 6.9m
          - generic [ref=e125]: Accounts
          - generic [ref=e127]: 5.2m
          - generic [ref=e128]: Admin
          - generic [ref=e130]: 4.1m
          - generic [ref=e131]: Catalogue
          - generic [ref=e133]: 3.3m
          - generic [ref=e134]: Search
          - generic [ref=e136]: 2.1m
      - generic [ref=e137]:
        - generic [ref=e139]:
          - heading "Flaky tests" [level=2] [ref=e140]
          - paragraph [ref=e141]: Failed at least once, then passed on retry
        - table [ref=e143]:
          - rowgroup [ref=e144]:
            - row [ref=e145]:
              - columnheader "Test" [ref=e146]
              - columnheader "Suite" [ref=e147]
              - columnheader "Failure rate" [ref=e148]
              - columnheader "Status" [ref=e149]
          - rowgroup [ref=e150]:
            - row [ref=e151]:
              - cell "checkout.spec.ts › applies a discount code" [ref=e152]
              - cell "Checkout" [ref=e153]
              - cell "18%" [ref=e154]
              - cell "Quarantine" [ref=e155]
            - row [ref=e158]:
              - cell "accounts.spec.ts › resets a password" [ref=e159]
              - cell "Accounts" [ref=e160]
              - cell "12%" [ref=e161]
              - cell "Quarantine" [ref=e162]
            - row [ref=e165]:
              - cell "checkout.spec.ts › splits a payment" [ref=e166]
              - cell "Checkout" [ref=e167]
              - cell "9%" [ref=e168]
              - cell "Monitor" [ref=e169]
            - row [ref=e172]:
              - cell "payments.spec.ts › refunds an order" [ref=e173]
              - cell "Payments" [ref=e174]
              - cell "7%" [ref=e175]
              - cell "Monitor" [ref=e176]
            - row [ref=e179]:
              - cell "accounts.spec.ts › merges duplicate profiles" [ref=e180]
              - cell "Accounts" [ref=e181]
              - cell "6%" [ref=e182]
              - cell "Monitor" [ref=e183]
            - row [ref=e186]:
              - cell "catalogue.spec.ts › filters by availability" [ref=e187]
              - cell "Catalogue" [ref=e188]
              - cell "4%" [ref=e189]
              - cell "Monitor" [ref=e190]
            - row [ref=e193]:
              - cell "checkout.spec.ts › restores an abandoned cart" [ref=e194]
              - cell "Checkout" [ref=e195]
              - cell "3%" [ref=e196]
              - cell "Monitor" [ref=e197]
```

# Test source

```ts
  1  | import { test, expect } from '../src/fixtures';
  2  | 
  3  | /**
  4  |  * Component-level baselines.
  5  |  *
  6  |  * A full-page snapshot tells you *something* changed; a component snapshot
  7  |  * tells you *what*. Both are kept deliberately: the page-level check catches
  8  |  * layout shifts between components, and these localise the failure once it
  9  |  * happens.
  10 |  */
  11 | const COMPONENTS = [
  12 |   { name: 'stat-tiles', testId: 'stat-tiles' },
  13 |   { name: 'trend-chart', testId: 'card-trend' },
  14 |   { name: 'outcomes-chart', testId: 'card-outcomes' },
  15 |   { name: 'duration-chart', testId: 'card-duration' },
  16 |   { name: 'flaky-table', testId: 'card-flaky' },
  17 |   { name: 'topbar', testId: 'topbar' },
  18 | ];
  19 | 
  20 | for (const component of COMPONENTS) {
  21 |   test(`${component.name} matches its baseline`, async ({ dashboard }) => {
  22 |     const page = await dashboard('light');
  23 | 
  24 |     await expect(page.getByTestId(component.testId))
  25 |       .toHaveScreenshot(`${component.name}.png`);
  26 |   });
  27 | }
  28 | 
  29 | test('the flaky table is masked where content would legitimately change', async ({
  30 |   dashboard,
  31 | }) => {
  32 |   const page = await dashboard('light');
  33 | 
  34 |   /* Masking is for regions whose content is genuinely dynamic in production —
  35 |      a run timestamp, a build number. Masked areas are painted over before
  36 |      comparison, so the surrounding layout is still verified while the volatile
  37 |      content cannot cause a false failure.
  38 | 
  39 |      Here the failure-rate column stands in for that: the layout is checked,
  40 |      the numbers are not. Reaching for a mask to silence a *real* difference is
  41 |      the misuse this guards against. */
> 42 |   await expect(page.getByTestId('card-flaky')).toHaveScreenshot('flaky-table-masked.png', {
     |                                                ^ Error: expect(locator).toHaveScreenshot(expected) failed
  43 |     mask: [page.locator('[data-testid="table-flaky-body"] td:nth-child(3)')],
  44 |     maskColor: '#cccccc',
  45 |   });
  46 | });
  47 | 
```