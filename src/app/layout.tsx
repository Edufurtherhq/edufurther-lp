import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { siteUrl } from '@/lib/config/env';
import { SITE_NAME } from '@/lib/seo/pageMetadata';
import { AnalyticsRoot } from './_shell/AnalyticsRoot';
import { CampaignLinks } from './_shell/CampaignLinks';
import { fontVariables } from './fonts';
import '@/styles/globals.css';

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: SITE_NAME,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

// Never read headers() or cookies() here: it would make every page dynamic.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={fontVariables}>
      <body>
        <AnalyticsRoot />
        {children}
        <CampaignLinks />
      </body>
    </html>
  );
}
