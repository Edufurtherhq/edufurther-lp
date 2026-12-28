import type { NextConfig } from 'next';
import { REDIRECTS } from './src/content/redirects';
import {
  appUrl,
  backend,
  photoFolder,
  posthogHosts,
  siteIndexable,
  siteIsDev,
  siteUrl,
} from './src/lib/config/env';
import { securityHeaders } from './src/lib/config/securityHeaders';

// Checked here so a missing or malformed address fails the build.
siteUrl();
appUrl();
posthogHosts();
backend();
const photos = photoFolder();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // next dev otherwise appends its own block to CLAUDE.md, which the owner maintains.
  agentRules: false,
  poweredByHeader: false,
  // Every source, width and quality the optimizer makes is billed: few widths,
  // cached for a month, and from elsewhere only the mentors' photos.
  images: {
    remotePatterns: photos ? [new URL(`${photos}**`)] : [],
    deviceSizes: [640, 1080, 1920],
    imageSizes: [48, 96, 256],
    minimumCacheTTL: 2678400,
  },
  // PostHog's addresses end in a slash, which Next would redirect away. Every
  // other address still gets that redirect, below.
  skipTrailingSlashRedirect: true,
  async redirects() {
    // Never a second slash first: `//evil.com/` would redirect to another site.
    const withoutSlash = '/:path((?!ingest/)[^/\\\\].*)';
    return [{ source: `${withoutSlash}/`, destination: '/:path', permanent: true }, ...REDIRECTS];
  },
  async headers() {
    const headers = securityHeaders({
      dev: siteIsDev(),
      indexable: siteIndexable(),
      app: appUrl(),
    });
    return [{ source: '/:path*', headers }];
  },
};

export default nextConfig;
