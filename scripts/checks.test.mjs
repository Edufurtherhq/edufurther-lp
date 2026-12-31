// node --test scripts/checks.test.mjs: each source check, run against a small
// project built for the case.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPTS = dirname(fileURLToPath(import.meta.url));

/** Runs one script in a throwaway project holding `files`. */
function run(script, files, { args = [], nodeArgs = [], after = () => {} } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'checks-'));
  try {
    for (const [name, text] of Object.entries(files)) {
      mkdirSync(dirname(join(dir, name)), { recursive: true });
      writeFileSync(join(dir, name), text);
    }
    const res = spawnSync(process.execPath, [...nodeArgs, join(SCRIPTS, script), ...args], {
      cwd: dir,
      encoding: 'utf8',
    });
    after(dir);
    return { code: res.status, out: res.stdout + res.stderr };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const ATOM = 'src/components/atoms/X/X.tsx';
const boundaries = (source, extra = {}) =>
  run('check-boundaries.mjs', { [ATOM]: source, ...extra });

test('boundaries: an ignored story may reach up, a component may not', () => {
  const up = "import { Y } from '@/components/molecules/Y';\nexport default Y;\n";
  const pkg = JSON.stringify({ checkBoundaries: { root: 'src', ignore: ['**/*.stories.tsx'] } });
  const files = { 'package.json': pkg, 'src/components/atoms/X/X.stories.tsx': up };
  assert.equal(boundaries('export {};', files).code, 0);
  assert.equal(boundaries(up, files).code, 1);
});

test('boundaries: a dynamic import between two exports is still seen', () => {
  const { code, out } = boundaries(
    "export const size = 1;\nconst X = lazy(() => import('@/components/organisms/X'));\nexport { b } from './b';\n",
  );
  assert.equal(code, 1);
  assert.match(out, /X\.tsx:2/);
});

test('boundaries: require, side-effect and type imports are seen', () => {
  for (const line of [
    "require('@/components/organisms/X');",
    "import '@/components/organisms/X';",
    "type T = import('@/components/organisms/X').T;",
  ])
    assert.equal(boundaries(line).code, 1, line);
});

test('boundaries: a helper named after a level is not one', () => {
  assert.equal(boundaries("import { gap } from '@/lib/layout';\nexport { gap };").code, 0);
});

test('boundaries: raw colours are caught where a colour can be', () => {
  for (const line of [
    "export const a = { color: '#0064ff' };",
    "export const a = { border: '1px solid #333' };",
    "export const a = 'bg-[#0064ff]';",
    'export const a = `linear-gradient(#abc, ${b})`;',
  ])
    assert.equal(boundaries(line).code, 1, line);
});

test('boundaries: links, ids, prose and comments are not colours', () => {
  for (const line of [
    'export const A = () => <a href="#cafe">Go</a>;',
    "export const A = () => <a href={on ? '#cafe' : '#face'}>Go</a>;",
    "export const a = 'Order #100';",
    'export const A = () => <p>Order #100</p>;',
    "// was #0064ff\nexport const a = 'https://x.org/#cafe';",
  ])
    assert.equal(boundaries(line).code, 0, line);
});

const copy = (source) => run('check-copy.mjs', { 'src/a.tsx': source });

test('copy: an apostrophe in JSX text does not turn a comment into copy', () => {
  const { code } = copy(
    "export const A = () => (\n  <div>\n    <p>Don't wait</p>\n    {/* hero — see design */}\n  </div>\n);\n",
  );
  assert.equal(code, 0);
});

test('copy: em dashes a user reads are caught, however they are written', () => {
  for (const line of [
    "export const A = () => <p>Visit https://app.example.org — it's free</p>;",
    'export const A = () => <p>Free &mdash; for everyone</p>;',
    'export const A = () => <p title="Free &#8212; all">x</p>;',
    "export const a = 'Free \\u{2014} all';",
    'export const a = `Hi ${name} — hello`;',
  ])
    assert.equal(copy(line).code, 1, line);
});

test('copy: a word is spelled one way, but a comment may be written any way', () => {
  assert.equal(copy('export const A = () => <p>Your organisation</p>;').code, 1);
  assert.equal(copy("export const a = 'Funded Programmes';").code, 1);
  assert.equal(copy("// a programme\nexport const a = 'A programmer at an organization';").code, 0);
});

test('copy: the line reported is the em dash, not the start of the text', () => {
  assert.match(
    copy('export const A = () => (\n  <p>\n    One\n    — two\n  </p>\n);').out,
    /a\.tsx:4 /,
  );
});

const tokens = (css) => run('check-tokens.mjs', { 'src/styles/tokens/a.css': css });

test('tokens: one colour spelt two ways, or on one line, is a duplicate', () => {
  for (const css of [
    ':root{\n--white: #fff;\n--surface: #FFFFFF;\n}',
    ':root{ --a: #abc; --b: #aabbccff; }',
  ])
    assert.equal(tokens(css).code, 1, css);
});

test('tokens: different colours, references and comments pass', () => {
  assert.equal(
    tokens(':root{ --a: #fff; --b: #ffffff80; --c: var(--a); /* --d: #fff; */ }').code,
    0,
  );
});

// Google Fonts, answered locally: the stylesheet, then the font.
const icons = (status, body) => {
  const stub = `globalThis.fetch = async (url) => String(url).includes('css2')
    ? new Response("src: url(https://f.example/x) format('woff2')")
    : new Response(${JSON.stringify(body)}, { status: ${status} });`;
  let font;
  const res = run(
    'fonts/pull-icons.mjs',
    {
      'src/components/atoms/Icon/iconNames.ts': "export const ICON_NAMES = ['add'] as const;",
      'src/app/fonts/material-symbols.woff2': 'good font',
    },
    {
      nodeArgs: ['--import', 'data:text/javascript,' + encodeURIComponent(stub)],
      after: (dir) => {
        font = readFileSync(join(dir, 'src/app/fonts/material-symbols.woff2'), 'utf8');
      },
    },
  );
  return { ...res, font };
};

test('icons: a failed or wrong download leaves the good font alone', () => {
  for (const [status, body] of [
    [503, 'wOF2 but an error'],
    [200, '<html>Too many requests</html>'],
  ]) {
    const { code, font } = icons(status, body);
    assert.notEqual(code, 0);
    assert.equal(font, 'good font');
  }
  assert.equal(icons(200, 'wOF2 data').font, 'wOF2 data');
});
