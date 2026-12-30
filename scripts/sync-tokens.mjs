#!/usr/bin/env node
/**
 * The design tokens are edufurther-app's, copied from one pinned commit
 * (tokens.lock.json) and never edited here. This site's own additions go in
 * src/styles/tokens/site.css.
 *
 *   node scripts/sync-tokens.mjs            copy from the pinned commit
 *   node scripts/sync-tokens.mjs <commit>   move the pin, then copy
 *   node scripts/sync-tokens.mjs --check    fail if a copy was edited (offline, CI)
 *
 * Exit 0 clean, 1 drift, 2 misconfigured or the download failed.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LOCK = 'tokens.lock.json';
const lock = JSON.parse(readFileSync(LOCK, 'utf8'));
const names = Object.keys(lock.files);
const local = (name) => join('src', 'styles', 'tokens', name);
const sha = (text) => createHash('sha256').update(text.replaceAll('\r\n', '\n')).digest('hex');
const die = (code, msg) => {
  console.error(`sync-tokens: ${msg}`);
  process.exit(code);
};

if (names.length === 0) die(2, `no files listed in ${LOCK}`);
const arg = process.argv[2];

if (arg === '--check') {
  const drift = names.filter(
    (n) => !existsSync(local(n)) || sha(readFileSync(local(n), 'utf8')) !== lock.files[n],
  );
  if (drift.length) {
    die(
      1,
      `edited or missing: ${drift.join(', ')}. Put changes in site.css, or run pnpm tokens:sync.`,
    );
  }
  console.log(`sync-tokens: clean (${names.length} files at ${lock.commit.slice(0, 8)})`);
} else {
  const commit = arg ?? lock.commit;
  if (!/^[0-9a-f]{40}$/.test(commit)) die(2, 'give a full 40-character commit');
  const texts = {};
  // All downloads first: a failure halfway leaves every file as it was.
  for (const n of names) {
    const url = `https://raw.githubusercontent.com/${lock.repo}/${commit}/${lock.path}/${n}`;
    const res = await fetch(url);
    if (!res.ok) die(2, `${url}: HTTP ${res.status}`);
    texts[n] = await res.text();
  }
  for (const n of names) {
    writeFileSync(local(n), texts[n]);
    lock.files[n] = sha(texts[n]);
  }
  writeFileSync(LOCK, `${JSON.stringify({ ...lock, commit }, null, 2)}\n`);
  console.log(`sync-tokens: ${names.length} files from ${commit.slice(0, 8)}`);
}
