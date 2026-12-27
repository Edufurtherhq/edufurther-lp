import type { MetadataRoute } from 'next';
import { PAGES } from '@/content/pages';
import { siteUrl } from '@/lib/config/env';
import { pagePath, type PageKey } from '@/lib/links';

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(PAGES) as PageKey[]).map((page) => ({
    url: new URL(pagePath(page), siteUrl()).href,
  }));
}
