#!/usr/bin/env node
/**
 * check-copy.mjs — no em dash reaches a user, and two words keep one spelling.
 *
 *   node scripts/check-copy.mjs
 *
 * Hard rule 1 of the `edufurther-ux-writer` spec: no em dash (—) in any string
 * a user reads. Use a period, comma, colon or parentheses. An en dash (–) is
 * for number and time ranges (9:00–10:00 am, Mon–Fri) and a hyphen is for
 * compound words, so neither is touched here.
 *
 * The site writes US English. "organisation" and "programme" are the two that kept
 * coming back, beside the other spelling.
 *
 * WHY THIS IS NOT A GREP. Two reasons, both found the hard way while fixing
 * the 14 that were already shipped:
 *
 *  1. Most em dashes in this repo are in prose comments, and the ones that
 *     span lines leave continuation lines carrying no `*` or `//`. A
 *     line-based filter calls those violations.
 *  2. Copy is not only in quoted strings. `{filename} — no longer available`
 *     sits in JSX text between tags, and `That's fine — fewer questions…` the
 *     same. A regex looking inside quotes misses every one of them, which is
 *     exactly how the first pass at this list came back two short.
 *
 * So each file is parsed, and only strings, template text and JSX text are
 * read. Comments never are, so an em dash is allowed there and nowhere else.
 * The HTML entities and the JavaScript escape reach the user as the same
 * character, so they count too.
 *
 * SKIPPED, deliberately: tests and what they share, stories and the mock API routes. Those hold
 * fixture content standing in for what a *person typed* (a mentee's
 * cancellation reason, say), and real people type em dashes. The rule governs
 * the product's own voice, not quoted user input.
 */
import { readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { listFiles } from './lib/files.mjs';
import { jsxTextIn, lineAt, parseSource, stringsIn } from './lib/source.mjs';

const ROOT = process.cwd();
const SRC = join(ROOT, 'src');
const EM_DASH = /—|&mdash;|&#0*8212;|&#x0*2014;|\\u\{?0*2014\}?/gi;

/** The British spelling, and the one this site uses. */
const SPELLINGS = { organisation: 'organization', programme: 'program' };
const AVOID = new RegExp(`${EM_DASH.source}|\\b(?:${Object.keys(SPELLINGS).join('|')})s?\\b`, 'gi');

/** Fixture content: what a person typed, not the product's voice. */
const isFixture = (p) =>
  /\.test\.[jt]sx?$/.test(p) ||
  /\.stories\.[jt]sx?$/.test(p) ||
  /\/(api\/mock|src\/test)\//.test(p.split(sep).join('/'));

const walk = (dir) =>
  listFiles(dir, { keep: (full, name) => /\.[jt]sx?$/.test(name) && !isFixture(full) });

/** The line of everything to avoid that a user can read. */
function offences(file, src) {
  const tree = parseSource(file, src);
  return [...stringsIn(tree), ...jsxTextIn(tree)]
    .flatMap(({ raw, start }) => [...raw.matchAll(AVOID)].map((m) => lineAt(tree, start + m.index)))
    .sort((a, b) => a - b);
}

const files = walk(SRC);
if (files.length === 0)
  throw new Error('check-copy: no source files found under src/. Run it from the repo root.');

const bad = [];
for (const file of files) {
  const src = readFileSync(file, 'utf8');
  if (src.search(AVOID) < 0) continue; // the common case, no parse needed
  const lines = src.split('\n');
  for (const n of offences(file, src)) {
    bad.push(
      `  ${relative(ROOT, file).split(sep).join('/')}:${n}  ${lines[n - 1].trim().slice(0, 96)}`,
    );
  }
}

if (bad.length) {
  process.stdout.write(
    `check-copy: ${bad.length} em dash(es) or British spellings in copy a user reads.\n` +
      `${bad.join('\n')}\n\n` +
      'Hard rule 1 (edufurther-ux-writer): use a period, comma, colon or parentheses.\n' +
      'An en dash (–) is only for ranges; a hyphen only for compound words.\n' +
      `One spelling across the site: ${Object.values(SPELLINGS).join(', ')}.\n`,
  );
  process.exit(1);
}
process.stdout.write(`check-copy: clean (${files.length} files).\n`);
