/**
 * Builds the composite images used in the README.
 *
 * Rendering an HTML layout and screenshotting it keeps the repo free of an
 * image-manipulation dependency, and the captions stay editable text.
 *
 *   node scripts/build-docs-images.mjs
 */
import { chromium } from '@playwright/test';
import { writeFile, unlink } from 'node:fs/promises';
import { join } from 'node:path';

const cwd = process.cwd();
const file = (p) => `file://${join(cwd, p)}`;

const SHELL = (title, body, width) => `<!doctype html>
<html><head><meta charset="utf-8"><style>
  :root { color-scheme: light; }
  body { margin:0; background:#f2f1ed; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; padding:26px; width:${width}px; box-sizing:border-box; }
  h1 { margin:0 0 4px; font-size:17px; color:#0b0b0b; letter-spacing:-.01em; }
  p.sub { margin:0 0 18px; font-size:13px; color:#52514e; }
  .row { display:grid; gap:16px; }
  figure { margin:0; }
  figcaption { font-size:11.5px; font-weight:650; text-transform:uppercase; letter-spacing:.06em; color:#898781; margin-bottom:7px; }
  figcaption.bad { color:#d03b3b; }
  img { width:100%; height:auto; display:block; border:1px solid rgba(11,11,11,.12); border-radius:10px; box-shadow:0 6px 18px rgba(11,11,11,.08); }
</style></head><body>
  <h1>${title.h}</h1><p class="sub">${title.s}</p>${body}
</body></html>`;

const b = await chromium.launch();

async function shot(html, out, width) {
  const tmp = join(cwd, '.docs-tmp.html');
  await writeFile(tmp, html, 'utf8');
  const p = await b.newPage({ viewport: { width, height: 600 }, deviceScaleFactor: 2 });
  await p.goto(file('.docs-tmp.html'));
  await p.waitForLoadState('load');
  await p.waitForTimeout(300);
  await p.screenshot({ path: out, fullPage: true });
  await p.close();
  await unlink(tmp);
  process.stdout.write(`wrote ${out}\n`);
}

// 1. Hero — the app under test, both themes.
await shot(SHELL(
  { h: 'The application under test', s: 'A QA metrics dashboard, rendered in both themes. Every value is a fixed literal so the pixels are reproducible.' },
  `<div class="row" style="grid-template-columns:1fr 1fr">
     <figure><figcaption>Light</figcaption><img src="${file('docs/preview-light.png')}"></figure>
     <figure><figcaption>Dark</figcaption><img src="${file('docs/preview-dark.png')}"></figure>
   </div>`, 1500), 'docs/hero.png', 1500);

// 2. The regression demo triptych.
const dir = 'test-results/components-stat-tiles-matches-its-baseline-desktop';
await shot(SHELL(
  { h: 'A regression the suite caught', s: 'Three plausible CSS changes: a lighter tile label, a smaller card radius, a smaller stat value. No selector broke, no assertion failed — only the pixels changed.' },
  `<div class="row" style="grid-template-columns:1fr">
     <figure><figcaption>Baseline</figcaption><img src="${file(dir + '/stat-tiles-expected.png')}"></figure>
     <figure><figcaption>Actual</figcaption><img src="${file(dir + '/stat-tiles-actual.png')}"></figure>
     <figure><figcaption class="bad">Pixel diff</figcaption><img src="${file(dir + '/stat-tiles-diff.png')}"></figure>
   </div>`, 1180), 'docs/regression-diff.png', 1180);

await b.close();
