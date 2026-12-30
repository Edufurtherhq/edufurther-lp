import type { MetadataRoute } from 'next';
import { LEGAL_PAGES, PAGES } from '@/content/pages';
import { siteUrl } from '@/lib/config/env';
import { pagePath, type PageKey } from '@/lib/links';

/** Every page that is ready. */
export default function sitemap(): MetadataRoute.Sitemap {
  const ready = (Object.keys(PAGES) as PageKey[]).filter((page) => !PAGES[page].soon);
  return [...ready.map(pagePath), ...Object.values(LEGAL_PAGES).map(({ path }) => path)].map(
    (path) => ({ url: new URL(path, siteUrl()).href }),
  );
}
