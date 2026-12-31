#!/usr/bin/env node
/**
 * render-og.mjs — draws the share image of every page in src/content/talks.ts.
 *
 *   pnpm build && pnpm start     (in another terminal)
 *   pnpm og:render [http://localhost:3000]
 *
 * Each card is drawn on the running site, so the title, map, font and colours are its own.
 * Run it when a title or a talk changes, and commit public/og.
 */
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import { TALKS } from '../src/content/talks.ts';

const base = process.argv[2] ?? 'http://localhost:3000';

/** How far apart routes end, in the map's own units. The site's plain dots may sit closer. */
const APART = 100;

const CSS = `
  /* A page's opening lies over everything, this card too. */
  dialog { display: none !important; }
  .og { position: fixed; inset: 0; z-index: 9999; overflow: hidden;
    background: var(--navy-900); color: var(--white); font-family: var(--font-brand); }
  .og * { box-sizing: border-box; margin: 0; }
  .og svg, .og .fade { position: absolute; inset: 0; width: 100%; height: 100%; }
  .og .fade { background: linear-gradient(90deg, var(--navy-900) 44%, transparent 60%); }
  .og .land { fill: var(--on-dark-fill); stroke: var(--on-dark-border); stroke-width: 0.6; }
  .og .route { fill: none; stroke: var(--mint-400); stroke-width: 3; stroke-linecap: round; }
  .og .stop { fill: var(--mint-400); }
  .og .lagos { fill: var(--action-primary); stroke: var(--white); stroke-width: 4; }
  .og .words { position: absolute; inset: 60px auto 60px 64px; width: 540px;
    display: flex; flex-direction: column; justify-content: space-between; }
  .og img { height: 46px; width: auto; align-self: flex-start; filter: brightness(0) invert(1); }
  .og h1 { font-size: 68px; font-weight: 700; line-height: 1.02; letter-spacing: -0.045em;
    text-wrap: balance; }
  .og h1.short { font-size: 84px; }
  .og h1 span { display: block; color: var(--mint-400); }
  .og .site { font-size: 27px; font-weight: 600; }
  .og .line { position: absolute; padding: 22px 24px; border-radius: 26px;
    font-size: 25px; font-weight: 500; line-height: 1.3; box-shadow: var(--shadow-prop); }
  .og .line p { text-wrap: balance; }
  .og .who { display: flex; align-items: center; gap: 12px; margin-bottom: 10px;
    font-size: 20px; font-weight: 700; }
  .og .who span { display: flex; align-items: center; justify-content: center;
    width: 44px; height: 44px; border-radius: 50%; font-size: 16px; }
  .og .asks { top: 44px; right: 150px; width: 390px; border-bottom-left-radius: 8px;
    background: var(--white); color: var(--ink-900); }
  .og .asks span { background: var(--mint-400); color: var(--navy-900); }
  .og .answers { right: 44px; bottom: 42px; width: 408px; border-top-right-radius: 8px;
    background: var(--action-primary); }
  .og .answers span { background: var(--white); color: var(--action-primary); }
`;

/** Other files here cannot be imported: they need the build. So Home itself is read. */
function readSite() {
  const side = (name) =>
    Number(document.querySelector(`meta[property="og:image:${name}"]`).content);
  // The last map has plain routes: the same every day, unlike the one with mentors on it.
  const svg = [...document.querySelectorAll('svg')].findLast((s) =>
    s.querySelector('use[href$="#land"]'),
  );
  return {
    size: { width: side('width'), height: side('height') },
    land: svg.querySelector('use').getAttribute('href'),
    routes: [...svg.querySelectorAll('path')].map((path) => path.getAttribute('d')),
    pages: [...document.querySelectorAll('header a, footer a')]
      .filter((a) => a.origin === location.origin)
      .map((a) => a.pathname),
  };
}

/** Lays the card over the page. Text goes in as text, never as markup. */
async function drawCard({ map, size, talk, apart }) {
  const meta = (name) => document.querySelector(`meta[property="og:${name}"]`).content;
  const el = (tag, className, ...children) => {
    const node = document.createElement(tag);
    node.className = className;
    node.append(...children);
    return node;
  };
  const shape = (tag, className, attributes) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    node.setAttribute('class', className);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    return node;
  };
  const line = (className, { initials, who, says }) =>
    el(
      'div',
      `line ${className}`,
      el('p', 'who', el('span', '', initials), who),
      el('p', '', says),
    );

  const logo = new Image();
  logo.src = '/brand/edufurther-logo-630.png';
  // The logo already says the name, unless the title ends on it.
  const name = meta('site_name');
  const said = meta('title').replace(`${name}: `, '').replace(` · ${name}`, '');
  if (!said.endsWith(talk.mint)) throw new Error(`"${said}" does not end in "${talk.mint}"`);
  const start = said.slice(0, -talk.mint.length);
  const title = el('h1', said.length < 30 ? 'short' : '', start[0].toUpperCase() + start.slice(1));
  title.append(el('span', '', talk.mint));

  const asks = line('asks', talk.asks);
  const answers = line('answers', talk.answers);
  const drawing = shape('svg', '', { viewBox: `0 0 ${size.width} ${size.height}` });
  const words = el('div', 'words', logo, title, el('p', 'site', 'edufurther.org'));
  const card = el('div', 'og', drawing, el('div', 'fade'), words, asks, answers);
  document.body.append(card);

  // Lagos sits between the two messages.
  const [x, y] = map.routes[0].match(/[\d.]+/g).map(Number);
  const world = shape('g', '', {
    transform: `translate(815 332) scale(1.05) translate(${-x} ${-y})`,
  });
  drawing.append(world);
  const land = shape('use', 'land', { href: map.land });
  world.append(land);
  const reply = answers.getBoundingClientRect();
  const ends = [];
  for (const d of map.routes) {
    const [cx, cy] = d
      .match(/[\d.]+/g)
      .map(Number)
      .slice(-2);
    // One to a part of the world, or they bunch up.
    if (ends.some((end) => Math.hypot(end.cx - cx, end.cy - cy) < apart)) continue;
    const dot = shape('circle', 'stop', { cx, cy, r: 9 });
    world.append(dot);
    const at = dot.getBoundingClientRect();
    // Not one that ends behind the reply, or is cut off at the edge.
    if (at.right > 1190 || (at.right > reply.left && at.bottom > reply.top)) {
      dot.remove();
      continue;
    }
    dot.before(shape('path', 'route', { d }));
    ends.push({ cx, cy });
  }
  world.append(shape('circle', 'lagos', { cx: x, cy: y, r: 12 }));
  await Promise.all([logo.decode(), document.fonts.ready]);
  // The coastline is its own file, and nothing says when it is in: it has no size until then.
  const late = Date.now() + 10_000;
  while (land.getBBox().width === 0) {
    if (Date.now() > late) throw new Error('render-og: the map did not load.');
    await new Promise((done) => setTimeout(done, 50));
  }
}

mkdirSync('public/og', { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  await page.goto(base, { waitUntil: 'networkidle' });
  const { pages, size, ...map } = await page.evaluate(readSite);
  await page.setViewportSize(size);
  const left = new Set(Object.keys(TALKS));
  for (const path of new Set(['/', ...pages])) {
    await page.goto(new URL(path, base).href, { waitUntil: 'networkidle' });
    const image = await page.getAttribute('meta[property="og:image"]', 'content');
    const key = /([^/]+)\.png$/.exec(image)[1];
    // Drawn already: a page without a talk borrows Home's.
    if (!left.delete(key)) continue;
    await page.addStyleTag({ content: CSS });
    await page.evaluate(drawCard, { map, size, talk: TALKS[key], apart: APART });
    await page.screenshot({ path: `public/og/${key}.png` });
    console.log(`public/og/${key}.png`);
  }
  if (left.size > 0) throw new Error(`render-og: no page shows ${[...left].join(', ')}.`);
} finally {
  await browser.close();
}
