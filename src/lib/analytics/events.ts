import type { PageKey, Role } from '@/lib/links';

/**
 * Everything this site measures. No name, email, search text or other personal
 * detail may be added here.
 */
export type AnalyticsEvents = {
  landing_viewed: { page: PageKey };
  audience_switched: { from: PageKey; to: Role };
  cta_clicked: {
    page: PageKey;
    /** A stable id, such as hero_find_mentor. */
    cta: string;
    target: 'signup_mentee' | 'signup_mentor' | 'explore' | 'page' | 'profile';
  };
  search_started: { page: PageKey; has_query: boolean; country: string | null };
  free_tool_clicked: { tool: string };
  site_request_submitted: { kind: 'partner' | 'nomination' | 'paid_interest' };
  faq_opened: { page: PageKey; index: number };
};

/** PostHog's own page view, which its web reports are built on. */
type VendorEvents = { $pageview: Record<string, never> };
type AllEvents = AnalyticsEvents & VendorEvents;

export type Send = (event: string, props: Record<string, unknown>) => void;
/** Before PostHog has loaded. Capped, so a page left open can't grow it. */
const MAX_WAITING = 50;
let send: Send | null = null;
let waiting: Parameters<Send>[] = [];

export function track<K extends keyof AllEvents>(event: K, props: AllEvents[K]): void {
  if (send) send(event, props);
  else if (waiting.length < MAX_WAITING) waiting.push([event, props]);
}

/** PostHog is ready: what waited goes first. */
export function connect(to: Send | null): void {
  send = to;
  if (!to) return;
  const held = waiting;
  waiting = [];
  held.forEach((args) => to(...args));
}

/** Tests only. */
export function resetEventsForTests() {
  send = null;
  waiting = [];
}
