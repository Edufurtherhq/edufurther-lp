import type { Metadata } from 'next';
import { PAGES, type PageCopy } from '@/content/pages';
import { pagePath, type PageKey } from '@/lib/links';

export const SITE_NAME = 'EduFurther';
export const OG_SIZE = { width: 1200, height: 630 };

/** The full title, tab and share card alike: the brand once, never twice. */
export const fullTitle = (title: string): string =>
  title.includes(SITE_NAME) ? title : `${title} · ${SITE_NAME}`;
export const pageTitle = (page: PageKey): string => fullTitle(PAGES[page].title);

type Described = PageCopy & {
  path: string;
  /** Whose share image it shows: Home's, unless it has its own. */
  image?: PageKey;
};

export function metadataFor({ title: name, description, path, soon, image = 'home' }: Described) {
  const title = fullTitle(name);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    ...(soon && { robots: { index: false, follow: true } }),
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      // Drawn once by scripts/render-og.mjs. Run it again when a title or a talk changes.
      images: [{ url: `/og/${image}.png`, ...OG_SIZE, alt: pageTitle(image) }],
    },
    twitter: { card: 'summary_large_image' },
  } satisfies Metadata;
}

export const pageMetadata = (page: PageKey): Metadata =>
  metadataFor({ ...PAGES[page], path: pagePath(page), image: page });
