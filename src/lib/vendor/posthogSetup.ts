import type { CaptureResult, PostHog, PostHogConfig } from 'posthog-js/dist/module.slim';
import { readCampaign } from '@/lib/campaign';
import { isSitePath } from '@/lib/links';
import type { VendorAnalytics } from './analytics';

/** Our own pages by path, anything else by site only. Never a query or a fragment. */
export function scrubUrl(value: string): string {
  if (value.startsWith('/')) return isSitePath(value) ? value : '/(other)';
  if (!URL.canParse(value)) return value;
  const { origin, pathname } = new URL(value);
  return origin === window.location.origin ? origin + scrubUrl(pathname) : origin;
}

const ADDRESS = /(url|pathname|referrer)$/;
/** What someone typed into a search engine, which PostHog reads off the referrer. */
const SEARCH_TEXT = /ph_keyword$/;

/** PostHog nests some addresses one level down, so this looks inside. */
function scrub<T>(value: T, key = ''): T {
  if (typeof value === 'string') return (ADDRESS.test(key) ? scrubUrl(value) : value) as T;
  if (Array.isArray(value)) return value.map((item) => scrub(item)) as T;
  if (value === null || typeof value !== 'object') return value;
  if (Object.getPrototypeOf(value) !== Object.prototype) return value;
  const kept = Object.entries(value).filter(([k]) => !SEARCH_TEXT.test(k));
  return Object.fromEntries(kept.map(([k, v]) => [k, scrub(v, k)])) as T;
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

/** Everything in this page's address but its campaign tags, which could name a person. */
const privateParams = () =>
  [...new URLSearchParams(window.location.search).keys()].filter((k) => !k.startsWith('utm_'));

/**
 * The app's setup (edufurther-app src/lib/vendor/posthogSetup.ts) without what
 * this site has no use for: accounts, session replay and error reports.
 */
export function posthogConfig(): Partial<PostHogConfig> {
  return {
    // Also named in src/proxy.ts and next.config.ts.
    api_host: '/ingest',
    // Until a yes: counted by PostHog's server, with no cookie or storage.
    cookieless_mode: 'on_reject',
    opt_out_capturing_by_default: true,
    person_profiles: 'identified_only',
    // Ad click ids (gclid, fbclid) can point to a person.
    mask_personal_data_properties: true,
    // After a yes PostHog keeps the first address on the device, before beforeSend sees it.
    custom_personal_data_properties: privateParams(),
    disable_capture_url_hashes: true,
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
  // PostHog keeps the yes where every tab reads it, so another tab or an earlier
  // visit may have set it. `on` is what this tab is doing.
  const stored = () => posthog.get_explicit_consent_status() === 'granted';
  let on = stored();
  // PostHog starts afresh at a yes and forgets which campaign brought them.
  const campaign = Object.fromEntries(readCampaign(window.location.search));
  return {
    send: (event, props, held) => {
      if (!held) posthog.capture(event, props);
      else posthog.capture(event, { ...props, ...held.page }, { timestamp: held.at });
    },
    setGranted: (granted) => {
      if (granted ? on && stored() : !on && !stored()) return;
      on = granted;
      if (granted) {
        posthog.opt_in_capturing({ captureEventName: false });
        posthog.register_for_session(campaign);
        return;
      }
      // reset() makes a fresh id and stores it, so its storage goes last.
      posthog.reset();
      posthog.opt_out_capturing();
      // Its own note of the no. Ours is ef_consent, and off is the default.
      posthog.clear_opt_in_out_capturing();
      posthog.persistence?.remove();
      posthog.sessionPersistence?.remove();
      // Its window and tab ids, which it leaves behind.
      for (const key of Object.keys(sessionStorage)) {
        if (key.startsWith('ph_')) sessionStorage.removeItem(key);
      }
    },
  };
}
