# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-page.spec.ts >> dashboard renders correctly in light mode
- Location: tests/full-page.spec.ts:13:7

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  Expected an image 1280px by 1491px, received 1280px by 1487px. 53042 pixels (ratio 0.03 of all image pixels) are different.

  Snapshot: dashboard-light.png

Call log:
  - Expect "toHaveScreenshot(dashboard-light.png)" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - Expected an image 1280px by 1491px, received 1280px by 1487px. 53042 pixels (ratio 0.03 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - Expected an image 1280px by 1491px, received 1280px by 1487px. 53042 pixels (ratio 0.03 of all image pixels) are different.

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
  1  | import { test, expect, type Theme } from '../src/fixtures';
  2  | 
  3  | /**
  4  |  * Full-page baselines, in both themes.
  5  |  *
  6  |  * These catch layout regressions no assertion would think to look for — a card
  7  |  * that reflows, a grid that collapses one breakpoint early, a shadow that
  8  |  * changes the rhythm of the page.
  9  |  */
  10 | const THEMES: Theme[] = ['light', 'dark'];
  11 | 
  12 | for (const theme of THEMES) {
  13 |   test(`dashboard renders correctly in ${theme} mode`, async ({ dashboard }) => {
  14 |     const page = await dashboard(theme);
  15 | 
> 16 |     await expect(page).toHaveScreenshot(`dashboard-${theme}.png`, {
     |                        ^ Error: expect(page).toHaveScreenshot(expected) failed
  17 |       fullPage: true,
  18 |     });
  19 |   });
  20 | }
  21 | 
```