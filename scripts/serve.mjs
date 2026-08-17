/**
 * Zero-dependency static server for the app under test.
 *
 * Playwright's webServer starts this, so `npm test` works from a clean
 * checkout with nothing else running.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const PORT = Number.parseInt(process.env.APP_PORT ?? '4173', 10);
const ROOT = new URL('../app/', import.meta.url).pathname;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
};

/*
 * Three plausible-looking mistakes:
 *   1. a tile label loses its weight and colour contrast
 *   2. the card radius drifts from the design system's 14px
 *   3. the stat value sheds a little size and its tabular figures
 * None of them break a selector, an assertion or a click target.
 */
const REGRESSION_CSS = `
.tile__label { font-weight: 400; color: var(--ink-muted); }
.card, .tile { border-radius: 6px; }
.tile__value { font-size: 30px; font-variant-numeric: normal; }
`;

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname === '/' ? '/index.html' : url.pathname;
  const file = join(ROOT, normalize(path).replace(/^(\.\.[/\\])+/, ''));

  try {
    let body = await readFile(file);

    /*
     * Regression demo. With INJECT_REGRESSION=1 the server appends a small
     * stylesheet that subtly breaks the layout — the kind of change a code
     * review waves through and no functional test notices, because every
     * element is still present, still labelled and still clickable.
     *
     * This is what `npm run demo:regression` exercises, and the diff it
     * produces is the image in the README.
     */
    if (process.env.INJECT_REGRESSION === '1' && file.endsWith('styles.css')) {
      body = Buffer.concat([body, Buffer.from(REGRESSION_CSS, 'utf8')]);
    }

    res.writeHead(200, {
      'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
}).listen(PORT, '127.0.0.1', () => {
  process.stdout.write(`App under test on http://127.0.0.1:${PORT}\n`);
});
