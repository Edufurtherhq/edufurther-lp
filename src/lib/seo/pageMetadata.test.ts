import { existsSync, readFileSync } from 'node:fs';
import { PAGES } from '@/content/pages';
import { TALKS } from '@/content/talks';
import type { PageKey } from '@/lib/links';
import { OG_SIZE, pageMetadata, pageTitle } from './pageMetadata';

const pages = Object.keys(PAGES) as PageKey[];

describe.each(pages)('metadata: %s', (page) => {
  it('fits what a search result shows, and names the brand once', () => {
    expect(PAGES[page].description.length).toBeLessThanOrEqual(155);
    expect(pageTitle(page).length).toBeLessThanOrEqual(70);
    expect(pageTitle(page).match(/EduFurther/g)).toHaveLength(1);
  });

  it('ends its title in the words its share image picks out', () => {
    expect(PAGES[page].title.endsWith(TALKS[page].mint)).toBe(true);
  });

  it('has a share image of the size it claims', () => {
    const file = `public/og/${page}.png`;
    expect(existsSync(file)).toBe(true);
    const png = readFileSync(file);
    expect({ width: png.readUInt32BE(16), height: png.readUInt32BE(20) }).toEqual(OG_SIZE);
  });
});

it('gives every page its own address, title and description', () => {
  const all = pages.map(pageMetadata);
  const distinct = (values: unknown[]) => new Set(values).size;
  expect(distinct(all.map((m) => m.alternates?.canonical))).toBe(pages.length);
  expect(distinct(all.map((m) => m.openGraph?.title))).toBe(pages.length);
  expect(distinct(all.map((m) => m.description))).toBe(pages.length);
});
