import type { Send } from '@/lib/analytics/events';

/**
 * PostHog enters the site here and nowhere else. It loads once the page is
 * idle, so it never competes with the first paint.
 */
export type VendorAnalytics = {
  send: Send;
  /** false: anonymous counts, with nothing stored on the device. */
  setGranted: (granted: boolean) => void;
};

const idle = () =>
  new Promise<void>((resolve) => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => resolve(), { timeout: 2000 });
    } else {
      setTimeout(resolve, 200);
    }
  });

let loading: Promise<VendorAnalytics> | null = null;

/** Starts PostHog once per page. Later calls get the same one. */
export function loadAnalytics(key: string): Promise<VendorAnalytics> {
  loading ??= idle()
    .then(() =>
      Promise.all([
        // Half the weight: without replay, surveys, flags and the rest we don't use.
        import('posthog-js/dist/module.slim'),
        import('./posthogSetup'),
      ]),
    )
    .then(([{ default: posthog }, { posthogConfig, wrap }]) => {
      posthog.init(key, posthogConfig());
      return wrap(posthog);
    });
  return loading;
}
