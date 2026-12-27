import type { Metadata } from 'next';
import { PAGES } from '@/content/pages';
import { pagePath, type PageKey } from '@/lib/links';

export const SITE_NAME = 'EduFurther';
export const OG_SIZE = { width: 1200, height: 630 };

/** The full title, tab and share card alike: the brand once, never twice. */
export function pageTitle(page: PageKey): string {
  const { title } = PAGES[page];
  return title.includes(SITE_NAME) ? title : `${title} · ${SITE_NAME}`;
}

export function pageMetadata(page: PageKey): Metadata {
  const { description } = PAGES[page];
  const title = pageTitle(page);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: pagePath(page) },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title,
      description,
      url: pagePath(page),
      // Drawn once by scripts/render-og.mjs. Run it again when a title changes.
      images: [{ url: `/og/${page}.png`, ...OG_SIZE, alt: title }],
    },
    twitter: { card: 'summary_large_image' },
  };
}
