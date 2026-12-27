import type { CaptureResult, PostHog, PostHogConfig } from 'posthog-js/dist/module.slim';
import { pageAt } from '@/lib/links';
import type { VendorAnalytics } from './analytics';

/** Our own pages by path, anything else by site only. Never a query or a fragment. */
export function scrubUrl(value: string): string {
  if (value.startsWith('/')) return pageAt(value) ? value : '/(other)';
  if (!URL.canParse(value)) return value;
  const { origin, pathname } = new URL(value);
  return origin === window.location.origin ? origin + scrubUrl(pathname) : origin;
}

const ADDRESS = /(url|pathname|referrer)$/;

/** PostHog nests some addresses one level down, so this looks inside. */
function scrub<T>(value: T, key = ''): T {
  if (typeof value === 'string') return (ADDRESS.test(key) ? scrubUrl(value) : value) as T;
  if (Array.isArray(value)) return value.map((item) => scrub(item)) as T;
  if (value === null || typeof value !== 'object') return value;
  if (Object.getPrototypeOf(value) !== Object.prototype) return value;
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, scrub(v, k)])) as T;
}

export function beforeSend(event: CaptureResult | null): CaptureResult | null {
  return (
    event && {
      ...event,
      properties: scrub(event.properties),
      ...(event.$set && { $set: scrub(event.$set) }),
      ...(event.$set_once && { $set_once: scrub(event.$set_once) }),
    }
  );
}

/**
 * The app's setup (edufurther-app src/lib/vendor/posthogSetup.ts) without what
 * this site has no use for: accounts, session replay and error reports.
 */
export function posthogConfig(): Partial<PostHogConfig> {
  return {
    api_host: '/ingest',
    // Until a yes: counted by PostHog's server, with no cookie or storage.
    cookieless_mode: 'on_reject',
    opt_out_capturing_by_default: true,
    person_profiles: 'identified_only',
    // Ad click ids (gclid, fbclid) can point to a person.
    mask_personal_data_properties: true,
    // Our own typed events only. The root sends one page view per page.
    autocapture: false,
    capture_pageview: false,
    capture_pageleave: true,
    capture_dead_clicks: false,
    capture_heatmaps: false,
    capture_exceptions: false,
    rageclick: false,
    capture_performance: false,
    disable_session_recording: true,
    disable_surveys: true,
    disable_product_tours: true,
    disable_conversations: true,
    disable_web_experiments: true,
    advanced_disable_flags: true,
    disable_external_dependency_loading: true,
    cross_subdomain_cookie: false,
    before_send: beforeSend,
  };
}

export function wrap(posthog: PostHog): VendorAnalytics {
  // An earlier yes is in PostHog's own storage, and may have been taken back in the app since.
  let on = posthog.get_explicit_consent_status() === 'granted';
  return {
    send: (event, props) => {
      posthog.capture(event, props);
    },
    setGranted: (granted) => {
      if (granted === on) return;
      on = granted;
      if (granted) {
        posthog.opt_in_capturing({ captureEventName: false });
        return;
      }
      // reset() makes a fresh id and stores it, so its storage goes last.
      posthog.reset();
      posthog.opt_out_capturing();
      posthog.persistence?.remove();
      posthog.sessionPersistence?.remove();
      // Its window and tab ids, which it leaves behind.
      for (const key of Object.keys(sessionStorage)) {
        if (key.startsWith('ph_')) sessionStorage.removeItem(key);
      }
    },
  };
}
