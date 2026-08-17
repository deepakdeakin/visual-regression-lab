# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: states.spec.ts >> toggling the theme repaints the whole page
- Location: tests/states.spec.ts:27:5

# Error details

```
Error: expect(locator).toHaveScreenshot(expected) failed

Locator: getByTestId('stat-tiles')
  Expected an image 1124px by 129px, received 1124px by 124px. 8941 pixels (ratio 0.07 of all image pixels) are different.

  Snapshot: stat-tiles-after-toggle.png

Call log:
  - Expect "toHaveScreenshot(stat-tiles-after-toggle.png)" with timeout 10000ms
    - verifying given screenshot expectation
  - waiting for getByTestId('stat-tiles')
    - locator resolved to <section class="tiles" data-testid="stat-tiles" aria-label="Headline metrics">…</section>
  - taking element screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - attempting scroll into view action
    - waiting for element to be stable
  - Expected an image 1124px by 129px, received 1124px by 124px. 8941 pixels (ratio 0.07 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - waiting for getByTestId('stat-tiles')
    - locator resolved to <section class="tiles" data-testid="stat-tiles" aria-label="Headline metrics">…</section>
  - taking element screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - attempting scroll into view action
    - waiting for element to be stable
  - captured a stable screenshot
  - Expected an image 1124px by 129px, received 1124px by 124px. 8941 pixels (ratio 0.07 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e8]:
      - heading "QA Metrics" [level=1] [ref=e9]
      - paragraph [ref=e10]: Release 4.12 · nightly regression
    - generic [ref=e11]:
      - group "Time range" [ref=e12]:
        - button "7d" [ref=e13] [cursor=pointer]
        - button "14d" [pressed] [ref=e14] [cursor=pointer]
        - button "30d" [ref=e15] [cursor=pointer]
      - button "Switch to light theme" [active] [ref=e16] [cursor=pointer]
  - main [ref=e19]:
    - region "Headline metrics" [ref=e20]:
      - article [ref=e21]:
        - paragraph [ref=e22]: Pass rate
        - paragraph [ref=e23]: 96.4%
        - paragraph [ref=e24]: 1.8 pts vs last release
      - article [ref=e27]:
        - paragraph [ref=e28]: Tests executed
        - paragraph [ref=e29]: 1,284
        - paragraph [ref=e30]: across 6 suites
      - article [ref=e31]:
        - paragraph [ref=e32]: Median duration
        - paragraph [ref=e33]: 4m 12s
        - paragraph [ref=e34]: 4 shards, in parallel
      - article [ref=e35]:
        - paragraph [ref=e36]: Flaky tests
        - paragraph [ref=e37]: "7"
        - paragraph [ref=e38]: passed only on retry
    - generic [ref=e42]:
      - generic [ref=e43]:
        - generic [ref=e45]:
          - heading "Pass rate, last 14 nightly runs" [level=2] [ref=e46]
          - paragraph [ref=e47]: Percentage of tests passing on the first attempt
        - img "Line chart of pass rate over the last 14 nightly runs, rising from 91.2 to 96.4 percent" [ref=e49]:
          - generic [ref=e50]: 88%
          - generic [ref=e51]: 91%
          - generic [ref=e52]: 94%
          - generic [ref=e53]: 97%
          - generic [ref=e54]: 100%
          - generic [ref=e58]: 91.2%
          - generic [ref=e60]: 90.4%
          - generic [ref=e62]: 96.4%
          - generic [ref=e63]: Jul 28
          - generic [ref=e64]: Jul 31
          - generic [ref=e65]: Aug 03
          - generic [ref=e66]: Aug 06
          - generic [ref=e67]: Aug 09
          - generic [ref=e68]: Aug 10
      - generic [ref=e69]:
        - generic [ref=e71]:
          - heading "Outcomes by suite" [level=2] [ref=e72]
          - paragraph [ref=e73]: Latest nightly run
        - generic [ref=e74]:
          - list [ref=e75]:
            - listitem [ref=e76]: Passed
            - listitem [ref=e78]: Flaky
            - listitem [ref=e80]: Failed
          - img "Stacked bar chart of passed, flaky and failed tests for each suite" [ref=e82]:
            - generic [ref=e83]: Checkout
            - generic [ref=e87]: "276"
            - generic [ref=e88]: Catalogue
            - generic [ref=e92]: "247"
            - generic [ref=e93]: Accounts
            - generic [ref=e97]: "223"
            - generic [ref=e98]: Payments
            - generic [ref=e102]: "192"
            - generic [ref=e103]: Admin
            - generic [ref=e106]: "187"
            - generic [ref=e107]: Search
            - generic [ref=e110]: "159"
      - generic [ref=e111]:
        - generic [ref=e113]:
          - heading "Slowest suites" [level=2] [ref=e114]
          - paragraph [ref=e115]: Wall-clock minutes, latest run
        - img "Bar chart of wall-clock minutes for each suite, Checkout slowest at 8.4 minutes" [ref=e117]:
          - generic [ref=e118]: Checkout
          - generic [ref=e120]: 8.4m
          - generic [ref=e121]: Payments
          - generic [ref=e123]: 6.9m
          - generic [ref=e124]: Accounts
          - generic [ref=e126]: 5.2m
          - generic [ref=e127]: Admin
          - generic [ref=e129]: 4.1m
          - generic [ref=e130]: Catalogue
          - generic [ref=e132]: 3.3m
          - generic [ref=e133]: Search
          - generic [ref=e135]: 2.1m
      - generic [ref=e136]:
        - generic [ref=e138]:
          - heading "Flaky tests" [level=2] [ref=e139]
          - paragraph [ref=e140]: Failed at least once, then passed on retry
        - table [ref=e142]:
          - rowgroup [ref=e143]:
            - row [ref=e144]:
              - columnheader "Test" [ref=e145]
              - columnheader "Suite" [ref=e146]
              - columnheader "Failure rate" [ref=e147]
              - columnheader "Status" [ref=e148]
          - rowgroup [ref=e149]:
            - row [ref=e150]:
              - cell "checkout.spec.ts › applies a discount code" [ref=e151]
              - cell "Checkout" [ref=e152]
              - cell "18%" [ref=e153]
              - cell "Quarantine" [ref=e154]
            - row [ref=e157]:
              - cell "accounts.spec.ts › resets a password" [ref=e158]
              - cell "Accounts" [ref=e159]
              - cell "12%" [ref=e160]
              - cell "Quarantine" [ref=e161]
            - row [ref=e164]:
              - cell "checkout.spec.ts › splits a payment" [ref=e165]
              - cell "Checkout" [ref=e166]
              - cell "9%" [ref=e167]
              - cell "Monitor" [ref=e168]
            - row [ref=e171]:
              - cell "payments.spec.ts › refunds an order" [ref=e172]
              - cell "Payments" [ref=e173]
              - cell "7%" [ref=e174]
              - cell "Monitor" [ref=e175]
            - row [ref=e178]:
              - cell "accounts.spec.ts › merges duplicate profiles" [ref=e179]
              - cell "Accounts" [ref=e180]
              - cell "6%" [ref=e181]
              - cell "Monitor" [ref=e182]
            - row [ref=e185]:
              - cell "catalogue.spec.ts › filters by availability" [ref=e186]
              - cell "Catalogue" [ref=e187]
              - cell "4%" [ref=e188]
              - cell "Monitor" [ref=e189]
            - row [ref=e192]:
              - cell "checkout.spec.ts › restores an abandoned cart" [ref=e193]
              - cell "Checkout" [ref=e194]
              - cell "3%" [ref=e195]
              - cell "Monitor" [ref=e196]
```

# Test source

```ts
  1  | import { test, expect } from '../src/fixtures';
  2  | 
  3  | /**
  4  |  * Interactive states.
  5  |  *
  6  |  * Hover and focus styles are where visual regressions hide: nothing in a
  7  |  * functional test asserts that a focus ring is still visible, and losing one is
  8  |  * an accessibility regression as much as a visual one.
  9  |  */
  10 | 
  11 | test('the theme toggle shows a focus ring when focused', async ({ dashboard }) => {
  12 |   const page = await dashboard('light');
  13 |   const toggle = page.getByTestId('theme-toggle');
  14 | 
  15 |   await toggle.focus();
  16 | 
  17 |   await expect(toggle).toHaveScreenshot('theme-toggle-focused.png');
  18 | });
  19 | 
  20 | test('the selected range option is visually distinct', async ({ dashboard }) => {
  21 |   const page = await dashboard('light');
  22 | 
  23 |   await expect(page.getByTestId('range-filter'))
  24 |     .toHaveScreenshot('range-filter-selected.png');
  25 | });
  26 | 
  27 | test('toggling the theme repaints the whole page', async ({ dashboard }) => {
  28 |   const page = await dashboard('light');
  29 | 
  30 |   await page.getByTestId('theme-toggle').click();
  31 |   await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  32 | 
  33 |   await expect(page.getByTestId('stat-tiles'))
> 34 |     .toHaveScreenshot('stat-tiles-after-toggle.png');
     |      ^ Error: expect(locator).toHaveScreenshot(expected) failed
  35 | });
  36 | 
```