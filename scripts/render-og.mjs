#!/usr/bin/env node
/**
 * render-og.mjs — draws the share image of every page in the sitemap that has its own.
 *
 *   pnpm build && pnpm start     (in another terminal)
 *   node scripts/render-og.mjs [http://localhost:3000]
 *
 * Each card is drawn on the running page itself, so the title, font and colours
 * are the site's own. Run it when a title changes, and commit public/og.
 */
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const base = process.argv[2] ?? 'http://localhost:3000';
const xml = await (await fetch(new URL('/sitemap.xml', base))).text();
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (paths.length === 0) throw new Error('render-og: the sitemap lists no pages.');

mkdirSync('public/og', { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const path of paths) {
    await page.goto(new URL(path, base).href, { waitUntil: 'networkidle' });
    const size = await page.evaluate(() =>
      ['width', 'height'].map((side) =>
        Number(document.querySelector(`meta[property="og:image:${side}"]`).content),
      ),
    );
    // Its picture is named for another page: it borrows that one's.
    const borrowed = await page.evaluate(() => {
      const meta = (name) => document.querySelector(`meta[property="og:${name}"]`).content;
      return meta('image:alt') !== meta('title');
    });
    if (borrowed) continue;
    await page.setViewportSize({ width: size[0], height: size[1] });
    const out = await page.evaluate(async () => {
      const meta = (name) => document.querySelector(`meta[property="og:${name}"]`).content;
      const card = document.createElement('div');
      card.style.cssText =
        'position:fixed;inset:0;z-index:99;display:flex;flex-direction:column;justify-content:space-between;' +
        'padding:72px;background:var(--navy-900);color:var(--white);font-family:var(--font-brand)';
      const logo = new Image();
      logo.src = '/brand/edufurther-logo-630.png';
      logo.style.cssText = 'height:48px;align-self:flex-start;filter:brightness(0) invert(1)';
      const title = document.createElement('p');
      // The logo already says the name.
      const name = meta('site_name');
      const text = meta('title').replace(`${name}: `, '').replace(` · ${name}`, '');
      title.textContent = text[0].toUpperCase() + text.slice(1);
      title.style.cssText =
        'max-width:960px;font-size:84px;font-weight:700;line-height:1.04;letter-spacing:-0.04em;text-wrap:balance';
      const bar = document.createElement('div');
      bar.style.cssText = 'width:120px;height:8px;border-radius:8px;background:var(--mint-400)';
      card.append(logo, title, bar);
      document.body.append(card);
      await Promise.all([logo.decode(), document.fonts.ready]);
      return new URL(meta('image')).pathname;
    });
    await page.screenshot({ path: `public${out}` });
    console.log(`public${out}`);
  }
} finally {
  await browser.close();
}
