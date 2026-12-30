// node --test scripts/review-page.test.mjs: the page review, run in a real
// browser against small pages, each with one known fault. Needs Chromium.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), 'review-page.mjs');
const page = (body, head = '') =>
  `<!doctype html><html lang="en"><head><title>t</title>${head}</head><body><main><h1>T</h1>${body}</main></body></html>`;
const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const shift = [600, 1900, 3200, 4500]
  .map(
    (ms) =>
      `setTimeout(() => { document.getElementById('s').style.height = '${ms / 20}px' }, ${ms});`,
  )
  .join('');

const PAGES = {
  '/ok': page('<a href="/ok">Home</a>'),
  '/no-ring': page('<a href="/ok">Home</a>', '<style>:focus-visible{outline:none}</style>'),
  '/shadow': page(
    '<button>Go</button>',
    '<style>button{box-shadow:0 1px 2px red}:focus-visible{outline:none}</style>',
  ),
  '/shadow-ring': page(
    '<button>Go</button>',
    '<style>button{transition:box-shadow .1s}:focus-visible{outline:none;box-shadow:0 0 0 3px blue}</style>',
  ),
  '/fades-in': page(
    '<a href="/ok">Home</a>',
    '<style>@keyframes in{from{opacity:0}}body{animation:in 6s linear}</style>',
  ),
  '/faint': page(
    '<p>Too pale</p>',
    '<style>@keyframes in{from{opacity:0}}p{color:#bbb;animation:in 1s linear}</style>',
  ),
  '/logo': page(`<a href="/ok"><img alt="EduFurther" width="40" height="40" src="${PIXEL}"></a>`),
  '/long': page('<a href="/ok">x</a> '.repeat(45) + '<button></button>'),
  '/shifts': page(
    `<div id="s"></div><p style="height:300px;background:#eee">x</p><script>${shift}
    // Keeps the network busy until every shift has happened.
    fetch('/slow')</script>`,
  ),
  '/noisy': page(`<img alt="" width="1" height="1" src="/noisy-vendor.png">`),
  '/closed': page(
    '<details><summary>More</summary><p>Hidden</p></details>',
    '<style>@keyframes in{from{opacity:0}}p{animation:in .3s linear}</style>',
  ),
  '/stuck': page(`<a href="/ok">Home</a> <button onfocus="while (true) {}">Go</button>`),
  '/fetches': page(`<p>Loading</p><script>fetch('/api/x')</script>`),
};

let server, base, dir;
before(async () => {
  dir = mkdtempSync(join(tmpdir(), 'review-'));
  server = createServer((req, res) => {
    if (req.url === '/slow') return setTimeout(() => res.end('ok'), 5000);
    const html = PAGES[req.url];
    res.writeHead(html ? 200 : 404, { 'content-type': 'text/html' });
    res.end(html ?? '');
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => {
  server.closeAllConnections();
  server.close();
  rmSync(dir, { recursive: true, force: true });
});

/** Runs the review at one width and returns its exit code and parsed report. */
function review(route, { args = [], config = {} } = {}) {
  writeFileSync(
    join(dir, 'package.json'),
    JSON.stringify({ reviewPage: { widths: [800], baseUrl: 'http://127.0.0.1:1', ...config } }),
  );
  return new Promise((resolve) => {
    execFile(
      process.execPath,
      [SCRIPT, route, '--json', '--base', base, ...args],
      { cwd: dir },
      (err, stdout, stderr) => {
        const report = stdout ? JSON.parse(stdout) : null;
        resolve({ code: err?.code ?? 0, stderr, report, result: report?.results[0] });
      },
    );
  });
}

test('a clean page passes, and --base beats package.json', async () => {
  const { code, result } = await review('/ok');
  assert.equal(code, 0, JSON.stringify(result));
  assert.ok(result.url.startsWith(base));
});

test('a missing focus ring fails, a resting shadow is not one', async () => {
  for (const route of ['/no-ring', '/shadow']) {
    const { code, result } = await review(route);
    assert.equal(code, 1, route);
    assert.match(result.focusIssues.join(), /no visible focus ring/);
  }
});

test('a ring drawn with a shadow that fades in counts', async () => {
  assert.deepEqual((await review('/shadow-ring')).result.focusIssues, []);
});

test('contrast is read after text has faded in, and still fails if it is too pale', async () => {
  assert.deepEqual((await review('/fades-in')).result.a11y, []);
  const { code, result } = await review('/faint');
  assert.equal(code, 1);
  assert.match(result.a11y.map((v) => v.id).join(), /color-contrast/);
});

test('a link named by its image has a name', async () => {
  assert.deepEqual((await review('/logo')).result.focusIssues, []);
});

test('the focus trace reaches the 46th stop', async () => {
  const { result } = await review('/long');
  assert.equal(result.focusStops.length, 46);
  assert.match(result.focusIssues.join(), /no accessible name/);
});

test('CLS is the worst window, not the sum of the visit', async () => {
  const { result } = await review('/shifts');
  assert.ok(result.vitals.cls > 0, 'the page must shift for this test to mean anything');
  assert.ok(result.vitals.cls < 0.1, String(result.vitals.cls));
});

test('an ignored URL is ignored as a console error and a bad request', async () => {
  assert.equal((await review('/noisy')).code, 1);
  assert.equal((await review('/noisy', { config: { ignoreConsole: ['noisy-vendor'] } })).code, 0);
});

test('--states fails when it forced nothing, and passes when it did', async () => {
  assert.equal((await review('/ok', { args: ['--states'] })).code, 1);
  const { code, result } = await review('/fetches', { args: ['--states'] });
  assert.equal(code, 0, JSON.stringify(result));
  assert.ok(result.forced > 0);
});

test('motion inside something closed is not waited for', async () => {
  const { code, result } = await review('/closed', { config: { hungMs: 20_000 } });
  assert.equal(code, 0, JSON.stringify(result));
});

test('a page that stops answering fails and says where, instead of holding the run', async () => {
  const { code, result } = await review('/stuck', { config: { hungMs: 6000 } });
  assert.equal(code, 1);
  assert.match(result.fatal, /stopped answering for 6s, during focus stop 2, after a "Home"/);
});

test('--json reports a page that will not load instead of crashing', async () => {
  const { code, result } = await review('/ok', {
    args: ['--base', 'http://127.0.0.1:1'],
    config: { outDir: 'fresh' },
  });
  assert.equal(code, 1);
  assert.match(result.fatal, /could not load/);
});
