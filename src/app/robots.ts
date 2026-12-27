import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/config/env';

// Crawlers may always read the pages; staging is kept out of search by the
// noindex header instead (lib/config/securityHeaders).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', siteUrl()).href,
  };
}
