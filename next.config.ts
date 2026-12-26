import type { NextConfig } from 'next';
import { siteIndexable, siteUrl } from './src/lib/config/env';
import { securityHeaders } from './src/lib/config/securityHeaders';

// Checked here so a missing or malformed SITE_URL fails the build.
siteUrl();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // next dev otherwise appends its own block to CLAUDE.md, which the owner maintains.
  agentRules: false,
  poweredByHeader: false,
  // Every source, width and quality the optimizer makes is billed: few widths,
  // cached for a month, and nothing remote.
  images: {
    remotePatterns: [],
    deviceSizes: [640, 1080, 1920],
    imageSizes: [48, 96, 256],
    minimumCacheTTL: 2678400,
  },
  async headers() {
    const headers = securityHeaders({
      dev: process.env.NODE_ENV === 'development',
      indexable: siteIndexable(),
    });
    return [{ source: '/:path*', headers }];
  },
};

export default nextConfig;
