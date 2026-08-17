/**
 * Builds a browsable diff gallery from a run's artefacts.
 *
 * Playwright writes `<name>-expected.png`, `<name>-actual.png` and
 * `<name>-diff.png` next to each failed comparison. Those files are the whole
 * story of a visual failure, but they sit in a folder tree nobody opens. This
 * turns them into one page: baseline, actual and diff side by side, with a
 * slider to wipe between before and after.
 *
 * Zero dependencies — reads the tree, copies the images, writes one HTML file.
 *
 *   node scripts/build-gallery.mjs [resultsDir] [outputDir] [linkHref] [linkLabel]
 */

import { readdir, mkdir, copyFile, writeFile, stat, open } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const RESULTS_DIR = process.argv[2] ?? 'test-results';
const OUTPUT_DIR = process.argv[3] ?? 'gallery';
const LINK_HREF = process.argv[4] ?? '';
const LINK_LABEL = process.argv[5] ?? '';

/** Recursively collects every file under a directory. */
async function walk(dir) {
  let entries;

  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }

  const found = [];

  for (const entry of entries) {
    const path = join(dir, entry.name);

    if (entry.isDirectory()) {
      found.push(...(await walk(path)));
    } else {
      found.push(path);
    }
  }

  return found;
}

/** Groups the three artefacts of one comparison by their shared stem. */
function groupComparisons(files) {
  const comparisons = new Map();

  for (const file of files) {
    const match = file.match(/^(.*)-(expected|actual|diff)\.png$/);

    if (!match) {
      continue;
    }

    const [, stem, kind] = match;
    const entry = comparisons.get(stem) ?? { stem, files: {} };
    entry.files[kind] = file;
    comparisons.set(stem, entry);
  }

  // A comparison is only worth showing if there is something to compare.
  return [...comparisons.values()].filter((c) => c.files.diff && c.files.actual);
}

const PROJECT_NAMES = new Set(['desktop', 'tablet', 'mobile']);

/**
 * Reads a PNG's dimensions from its IHDR header.
 *
 * Width and height sit at bytes 16–24 of every PNG, so this needs 24 bytes and
 * no image library. The layout depends on the answer: a full-page screenshot
 * and a single component are the same kind of artefact but need very different
 * amounts of room.
 */
async function pngSize(path) {
  try {
    const handle = await open(path, 'r');
    const buffer = Buffer.alloc(24);
    await handle.read(buffer, 0, 24, 0);
    await handle.close();

    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  } catch {
    return { width: 0, height: 0 };
  }
}

/**
 * Derives a caption from the artefact path.
 *
 * Playwright truncates long test names and splices in a short hash, so the
 * directory is not a recoverable sentence — an earlier version tried to
 * prettify it back into prose and produced things like
 * "components the … table 87cd4 t would legitimately change desktop".
 *
 * Only the parts that are reliable are shown: the spec file and the project.
 * The snapshot filename is already the most meaningful label, so it stays as
 * the heading.
 */
function titleFor(stem) {
  const parts = stem.split(sep);
  const snapshot = parts[parts.length - 1];
  const tokens = (parts[parts.length - 2] ?? '').split('-').filter(Boolean);

  const project = PROJECT_NAMES.has(tokens[tokens.length - 1])
    ? tokens[tokens.length - 1]
    : '';
  const spec = tokens[0] ?? '';

  return { snapshot, spec, project };
}

const files = await walk(RESULTS_DIR);
const comparisons = groupComparisons(files);

await mkdir(join(OUTPUT_DIR, 'images'), { recursive: true });

const cards = [];

for (const [index, comparison] of comparisons.entries()) {
  const copied = {};

  for (const [kind, source] of Object.entries(comparison.files)) {
    const name = `${index}-${kind}.png`;
    await copyFile(source, join(OUTPUT_DIR, 'images', name));
    copied[kind] = `images/${name}`;
  }

  const { snapshot, spec, project } = titleFor(comparison.stem);

  /* Three tall screenshots side by side give each about a third of the page,
     which renders a 1280px-wide capture at roughly 38% — enough to see that
     something changed, not what. Anything close to square or taller is laid
     out one per row instead, so it renders near its natural size. Wide, short
     component captures still read perfectly in a triptych. */
  const { width, height } = await pngSize(join(OUTPUT_DIR, copied.diff));
  const isTall = width > 0 && height / width > 0.9;

  cards.push(`
    <article class="card">
      <header class="card__head">
        <h2 class="card__title">${escapeHtml(snapshot)}.png</h2>
        <p class="card__test">
          ${spec ? `<code>${escapeHtml(spec)}.spec.ts</code>` : ''}
          ${project ? `<span class="tag">${escapeHtml(project)}</span>` : ''}
        </p>
      </header>

      <div class="triptych${isTall ? ' triptych--stacked' : ''}">
        ${copied.expected ? panel('Baseline', copied.expected) : ''}
        ${panel('Actual', copied.actual)}
        ${panel('Diff', copied.diff, 'is-diff')}
      </div>

      ${copied.expected ? slider(copied.expected, copied.actual, index) : ''}
    </article>`);
}

function panel(label, src, modifier = '') {
  /* Three full-page screenshots side by side leave each about a third of its
     natural width, which is enough to see *that* something changed and not
     enough to see *what*. The panel shows the top of the image at full width
     and links to the original, rather than shrinking the whole thing. */
  return `
        <figure class="panel ${modifier}">
          <figcaption class="panel__label">${label}</figcaption>
          <a class="panel__link" href="${src}" target="_blank" rel="noreferrer noopener"
             title="Open the full-size ${label.toLowerCase()} screenshot">
            <img class="panel__image" src="${src}" alt="${label} screenshot" loading="lazy">
          </a>
        </figure>`;
}

function slider(expected, actual, index) {
  return `
      <details class="wipe">
        <summary class="wipe__summary">Wipe between baseline and actual</summary>
        <div class="wipe__stage" style="--position:50%" data-wipe="${index}">
          <img class="wipe__base" src="${expected}" alt="Baseline">
          <div class="wipe__overlay"><img src="${actual}" alt="Actual"></div>
          <div class="wipe__handle" aria-hidden="true"></div>
          <input class="wipe__range" type="range" min="0" max="100" value="50"
                 aria-label="Reveal the actual screenshot">
        </div>
      </details>`;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[char]));
}

const empty = `
  <div class="empty">
    <h2>No visual differences</h2>
    <p>Every screenshot matched its baseline. This gallery only has content when a comparison fails.</p>
  </div>`;

const link = LINK_HREF
  ? `<p class="topbar-link"><a href="${LINK_HREF}">${escapeHtml(LINK_LABEL)}</a></p>`
  : '';

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Visual diff gallery</title>
<style>
  :root {
    color-scheme: light dark;
    --plane: #f9f9f7; --surface: #fcfcfb; --ink: #0b0b0b;
    --ink-secondary: #52514e; --ink-muted: #898781;
    --border: rgba(11,11,11,.10); --accent: #2a78d6; --critical: #d03b3b;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --plane: #0d0d0d; --surface: #1a1a19; --ink: #fff;
      --ink-secondary: #c3c2b7; --border: rgba(255,255,255,.10); --accent: #3987e5;
    }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; background: var(--plane); color: var(--ink);
    font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  header.top {
    padding: 22px 28px; background: var(--surface);
    border-bottom: 1px solid var(--border);
  }
  header.top h1 { margin: 0; font-size: 19px; letter-spacing: -.01em; }
  header.top p { margin: 4px 0 0; color: var(--ink-secondary); font-size: 13.5px; }
  .count {
    display: inline-block; margin-left: 8px; padding: 1px 9px; border-radius: 999px;
    background: var(--critical); color: #fff; font-size: 12.5px; font-weight: 600;
  }
  main { max-width: 1560px; margin: 0 auto; padding: 22px 28px 60px; }
  .card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; margin-bottom: 20px; overflow: hidden;
  }
  .card__head { padding: 16px 18px 8px; }
  .card__title { margin: 0; font-size: 15px; font-family: ui-monospace, Menlo, monospace; }
  .card__test { margin: 3px 0 0; font-size: 12.5px; color: var(--ink-secondary); }
  .triptych {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 10px 18px 18px;
  }
  /* Tall captures get the full width of the card, one per row. */
  .triptych--stacked { grid-template-columns: 1fr; gap: 18px; }
  .triptych--stacked .panel__image { max-height: 900px; }
  @media (max-width: 860px) { .triptych { grid-template-columns: 1fr; } }
  .panel { margin: 0; }
  .panel__label {
    font-size: 11.5px; font-weight: 600; text-transform: uppercase;
    letter-spacing: .05em; color: var(--ink-muted); margin-bottom: 6px;
  }
  .panel.is-diff .panel__label { color: var(--critical); }
  .panel__link { display: block; position: relative; }
  .panel__image {
    width: 100%; display: block;
    max-height: 460px; object-fit: cover; object-position: top center;
    border: 1px solid var(--border); border-radius: 8px; cursor: zoom-in;
    background: repeating-conic-gradient(#0000 0 25%, rgba(128,128,128,.10) 0 50%) 0 0/16px 16px;
  }
  .panel__link:hover .panel__image { border-color: var(--accent); }
  .tag {
    display: inline-block; padding: 1px 8px; border-radius: 999px;
    background: var(--surface); border: 1px solid var(--border);
    font-size: 11.5px; color: var(--ink-secondary);
  }
  .card__test code { font-size: 12px; color: var(--ink-secondary); }
  .hint { margin: 0 0 18px; font-size: 13px; color: var(--ink-secondary); }
  .wipe { border-top: 1px solid var(--border); }
  .wipe__summary {
    padding: 12px 18px; cursor: pointer; font-size: 13px; color: var(--accent); font-weight: 550;
  }
  .wipe__stage { position: relative; margin: 0 18px 18px; line-height: 0; }
  .wipe__stage img { width: 100%; height: auto; display: block; border-radius: 8px; }
  .wipe__overlay {
    position: absolute; inset: 0; overflow: hidden; width: var(--position);
    border-right: 2px solid var(--accent);
  }
  .wipe__overlay img { width: calc(100% * (100 / 1)); max-width: none; }
  .wipe__range {
    position: absolute; inset: auto 0 -6px; width: 100%; margin: 0; cursor: ew-resize;
  }
  .empty { text-align: center; padding: 80px 20px; color: var(--ink-secondary); }
  .empty h2 { color: var(--ink); margin: 0 0 8px; }
  .topbar-link { margin: 10px 0 0; font-size: 13.5px; }
  .topbar-link a { color: var(--accent); font-weight: 550; }
</style>
</head>
<body>
  <header class="top">
    <h1>Visual diff gallery${comparisons.length ? `<span class="count">${comparisons.length} changed</span>` : ''}</h1>
    <p>Baseline, actual and pixel diff for every screenshot that did not match.</p>
    ${link}
  </header>
  <main>
    ${cards.length ? '<p class="hint">Full-page captures are shown one per row; component captures are shown side by side. Long images are cropped to their top edge — click any image to open it at full size.</p>' : ''}
    ${cards.length ? cards.join('\n') : empty}
  </main>
<script>
  // The overlay is clipped by width, so the inner image must keep the stage's
  // full width or the two halves would not line up.
  for (const stage of document.querySelectorAll('[data-wipe]')) {
    const range = stage.querySelector('.wipe__range');
    const overlayImage = stage.querySelector('.wipe__overlay img');

    const sync = () => {
      stage.style.setProperty('--position', range.value + '%');
      overlayImage.style.width = stage.clientWidth + 'px';
    };

    range.addEventListener('input', sync);
    window.addEventListener('resize', sync);
    sync();
  }
</script>
</body>
</html>
`;

await writeFile(join(OUTPUT_DIR, 'index.html'), html, 'utf8');

const total = comparisons.length;
process.stdout.write(
  total === 0
    ? `No visual differences found under ${RESULTS_DIR}. Gallery written to ${OUTPUT_DIR}/index.html\n`
    : `${total} changed screenshot(s). Gallery written to ${OUTPUT_DIR}/index.html\n`,
);

// Keep the exit code neutral: building a report is not a verdict on the run.
await stat(join(OUTPUT_DIR, 'index.html'));
