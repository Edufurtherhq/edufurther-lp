import type { PageKey, Role } from '@/lib/links';
import type { RequestKind } from '@/lib/siteRequests';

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
    target: 'signup_mentee' | 'signup_mentor' | 'explore' | 'page' | 'profile' | 'email';
  };
  search_started: { page: PageKey; has_query: boolean; country: string | null };
  free_tool_clicked: { tool: string };
  site_request_submitted: { kind: RequestKind };
  faq_opened: { page: PageKey; index: number };
};

/** PostHog's own page view, which its web reports are built on. */
type VendorEvents = { $pageview: Record<string, never> };
type AllEvents = AnalyticsEvents & VendorEvents;

/** Where and when a held event happened. PostHog would record where it was sent. */
export type Held = { page: { $current_url: string; $pathname: string }; at: Date };
export type Send = (event: string, props: Record<string, unknown>, held?: Held) => void;
/** Before PostHog has loaded. Capped, so a page left open can't grow it. */
const MAX_WAITING = 50;
let send: Send | null = null;
let waiting: Parameters<Send>[] = [];

export function track<K extends keyof AllEvents>(event: K, props: AllEvents[K]): void {
  if (send) return send(event, props);
  if (waiting.length >= MAX_WAITING) return;
  const { href, pathname } = window.location;
  const page = { $current_url: href, $pathname: pathname };
  waiting.push([event, props, { page, at: new Date() }]);
}

/** PostHog is ready: what waited goes first. */
export function connect(to: Send): void {
  send = to;
  const held = waiting;
  waiting = [];
  held.forEach((args) => to(...args));
}

/** Tests only. */
export function resetEventsForTests() {
  send = null;
  waiting = [];
}
