// node --test scripts/check-bundle-secrets.test.mjs (vitest only runs src/).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomBytes } from 'node:crypto';
import { scanText, scanDirs } from './check-bundle-secrets.mjs';

// Fakes are built at run time, so no key-shaped string sits in the repo for a
// secret scanner to flag.
const b64url = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
const fakeJwt = (role) =>
  [
    b64url({ alg: 'HS256', typ: 'JWT' }),
    b64url({
      iss: 'supabase',
      ref: 'abcdefghijklmnopqrst',
      role,
      iat: 1700000000,
      exp: 2000000000,
    }),
    randomBytes(32).toString('base64url'),
  ].join('.');
const fakeSecretKey = () => 'sb_' + 'secret_' + randomBytes(24).toString('base64url');

// Minified the way Next ships an inlined NEXT_PUBLIC_ value.
const inBundle = (value) => `let a="${value}";export const c=()=>a;`;

test('a planted new-format secret key is caught', () => {
  assert.deepEqual(scanText(inBundle(fakeSecretKey())), ['Supabase secret key']);
});

test('a planted service-role JWT is caught', () => {
  assert.deepEqual(scanText(inBundle(fakeJwt('service_role'))), ['Supabase service-role JWT']);
});

test('the public anon JWT and publishable key pass', () => {
  assert.deepEqual(scanText(inBundle(fakeJwt('anon'))), []);
  assert.deepEqual(
    scanText(inBundle('sb_' + 'publishable_' + randomBytes(24).toString('base64url'))),
    [],
  );
});

test('the SDK text that mentions the words passes', () => {
  const sdk = [
    'jn=e=>e.startsWith(`sb_publishable_`)||e.startsWith(`sb_secret_`)',
    "key.startsWith('sb_publishable_') || key.startsWith('sb_secret_')",
    '* New-format Supabase API keys (`sb_publishable_…` / `sb_secret_…`) are not JWTs',
    'This method requires the service_role key. role:"service_role"',
  ].join('\n');
  assert.deepEqual(scanText(sdk), []);
});

test('the existing patterns still fire', () => {
  assert.deepEqual(scanText('x="sk_' + 'live_abc"'), ['Stripe key']);
  assert.deepEqual(scanText('AKIA' + 'ABCDEFGHIJKLMNOP'), ['AWS access key']);
});

test('restricted Stripe keys and fine-grained GitHub tokens are caught', () => {
  assert.deepEqual(scanText(inBundle('rk_' + 'live_' + randomBytes(12).toString('hex'))), [
    'Stripe key',
  ]);
  assert.deepEqual(scanText(inBundle('github_' + 'pat_' + randomBytes(20).toString('hex'))), [
    'GitHub token',
  ]);
});

test('a prerendered page is scanned; the server code beside it is not', () => {
  const root = mkdtempSync(join(tmpdir(), 'bundle-'));
  const app = join(root, '.next', 'server', 'app');
  try {
    mkdirSync(app, { recursive: true });
    writeFileSync(join(app, 'index.html'), inBundle(fakeSecretKey()));
    writeFileSync(join(app, 'index.rsc'), inBundle(fakeSecretKey()));
    writeFileSync(join(app, 'page.js'), inBundle(fakeSecretKey()));
    const { findings } = scanDirs([join(root, '.next', 'server')]);
    assert.deepEqual(findings.map((f) => f.file).sort(), [
      join(app, 'index.html'),
      join(app, 'index.rsc'),
    ]);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('scanDirs names the file and skips binaries', () => {
  const dir = mkdtempSync(join(tmpdir(), 'bundle-'));
  try {
    mkdirSync(join(dir, 'chunks'));
    writeFileSync(join(dir, 'chunks', 'clean.js'), 'console.log("hi")');
    writeFileSync(join(dir, 'chunks', 'leak.js'), inBundle(fakeSecretKey()));
    writeFileSync(
      join(dir, 'font.woff2'),
      Buffer.concat([Buffer.from([0]), Buffer.from(fakeSecretKey())]),
    );
    const { files, findings } = scanDirs([dir]);
    assert.equal(files, 2);
    assert.deepEqual(findings, [
      { file: join(dir, 'chunks', 'leak.js'), kinds: ['Supabase secret key'] },
    ]);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
