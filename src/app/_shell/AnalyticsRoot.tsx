'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { ConsentBanner } from '@/components/organisms/ConsentBanner/ConsentBanner';
import { answerConsent, useConsent } from '@/lib/analytics/consentStore';
import { watchCtas } from '@/lib/analytics/ctaClicks';
import { connect, track } from '@/lib/analytics/events';
import { posthogKey } from '@/lib/config/env';
import { pageAt } from '@/lib/links';
import { loadAnalytics } from '@/lib/vendor/analytics';

/** The cookie banner, PostHog in the mode the answer allows, and one view per page. */
export function AnalyticsRoot() {
  const key = posthogKey();
  return key ? <Analytics projectKey={key} /> : null;
}

function Analytics({ projectKey }: { projectKey: string }) {
  const { answer, asking } = useConsent();
  const pathname = usePathname();
  const viewed = useRef<string | null>(null);

  useEffect(() => {
    let wanted = true;
    loadAnalytics(projectKey)
      .then((vendor) => {
        if (!wanted) return;
        vendor.setGranted(answer?.granted ?? false);
        connect(vendor.send);
      })
      .catch(() => {
        // Blocked by the browser or an extension. The site works without it.
      });
    return () => {
      wanted = false;
    };
    // Each answer is a new object, so a second no still reaches PostHog.
  }, [projectKey, answer]);

  useEffect(watchCtas, []);

  useEffect(() => {
    if (viewed.current === pathname) return;
    viewed.current = pathname;
    track('$pageview', {});
    const page = pageAt(pathname);
    if (page) track('landing_viewed', { page });
  }, [pathname]);

  return asking ? (
    <ConsentBanner
      takeFocus={answer !== null}
      onAnswer={(method) => {
        answerConsent(method);
        // The button pressed is gone: carry on from the page, not from nowhere.
        document.getElementById('main')?.focus({ preventScroll: true });
      }}
    />
  ) : null;
}
