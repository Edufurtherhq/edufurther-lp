#!/usr/bin/env node
/**
 * review-stories.mjs: opens every Storybook story in a real browser, as it is and
 * with reduced motion, at phone and desktop widths. Fails on an axe violation, an
 * uncaught error, or sideways scrolling. Screenshots go to .review/stories: look at them.
 *
 *   pnpm build-storybook && pnpm review:stories [name filter]
 */
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';

const ROOT = join(process.cwd(), 'storybook-static');
const OUT = join(process.cwd(), '.review', 'stories');
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};

if (!existsSync(join(ROOT, 'index.json'))) {
  console.error('review-stories: no storybook-static. Run `pnpm build-storybook` first.');
  process.exit(2);
}
const filter = process.argv[2] ?? '';
const stories = Object.values(JSON.parse(readFileSync(join(ROOT, 'index.json'), 'utf8')).entries)
  .filter((e) => e.type === 'story' && e.id.includes(filter))
  .map((e) => e.id);
if (stories.length === 0) {
  console.error('review-stories: no stories matched.');
  process.exit(2);
}

const server = createServer((req, res) => {
  const path = join(ROOT, normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!path.startsWith(ROOT) || !existsSync(path) || !statSync(path).isFile()) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
  createReadStream(path).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

/**
 * Waits out every animation that ends. Storybook also holds a story's background
 * back until then, so an early look reads light text on white.
 */
async function settled(page) {
  await page.evaluate(() =>
    Promise.allSettled(
      document
        .getAnimations()
        .filter((a) => a.effect?.getComputedTiming().endTime !== Infinity)
        .map((a) => a.finished),
    ),
  );
  await page.waitForTimeout(400);
}

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const problems = [];
/** Stories open at once: enough to finish in a minute, few enough not to starve each other. */
const AT_ONCE = 6;
for (const width of [390, 1440]) {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const context = await browser.newContext({ viewport: { width, height: 700 }, reducedMotion });
    const queue = [...stories];
    const review = async (id) => {
      const page = await context.newPage();
      const where = `${id} at ${width}${reducedMotion === 'reduce' ? ', reduced motion' : ''}`;
      page.on('pageerror', (e) => problems.push(`${where}: ${e.message}`));
      // Storybook takes a story's own globals (its background) from the story itself.
      // manual: the a11y addon would otherwise run its own axe in the page, and two cannot run at once.
      await page.goto(`${base}/iframe.html?id=${id}&viewMode=story&globals=a11y.manual:!true`);
      await page
        .locator('body.sb-show-main')
        .waitFor({ timeout: 15_000 })
        .catch(() => problems.push(`${where}: did not render`));
      await page.evaluate(() => document.fonts.ready);
      // Reveals settle, so contrast is read on what people see.
      await page.waitForTimeout(reducedMotion === 'reduce' ? 50 : 1500);
      await settled(page);
      // Anything below the fold reveals when scrolled to: show it, then let it settle.
      if (await page.evaluate(() => document.documentElement.scrollHeight > innerHeight + 1)) {
        await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
        await page.waitForTimeout(100);
        await settled(page);
      }
      const over = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      if (over > 1) problems.push(`${where}: ${over}px sideways scroll`);
      const { violations } = await new AxeBuilder({ page })
        .include('#storybook-root')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      for (const v of violations)
        problems.push(`${where}: ${v.id}, ${v.help} (${v.nodes[0]?.target.join(' ')})`);
      if (reducedMotion === 'no-preference')
        await page.screenshot({ path: join(OUT, `${id}-${width}.png`) });
      await page.close();
    };
    const worker = async () => {
      for (let id = queue.shift(); id; id = queue.shift()) await review(id);
    };
    await Promise.all(Array.from({ length: AT_ONCE }, worker));
    await context.close();
  }
}
await browser.close();
server.close();

for (const p of problems) console.log(`  ${p}`);
console.log(`review-stories: ${stories.length} stories, ${problems.length} problem(s)`);
process.exit(problems.length ? 1 : 0);
