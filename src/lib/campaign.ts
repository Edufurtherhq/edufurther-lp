import { appUrl } from '@/lib/config/env';

const KEYS = ['utm_source', 'utm_medium', 'utm_campaign'] as const;
const MAX_LENGTH = 100;

/** The campaign tags in an address, and nothing else from it. */
export function readCampaign(search: string): URLSearchParams {
  const from = new URLSearchParams(search);
  const tags = new URLSearchParams();
  for (const key of KEYS) {
    const value = from.get(key);
    if (value) tags.set(key, value.slice(0, MAX_LENGTH));
  }
  return tags;
}

/** What this visitor arrived with. In memory: nothing is stored. */
let arrived = new URLSearchParams();

/** The same link with the tags added, for the app and this site's other pages. Any other address is left alone. */
export function withCampaign(href: string, tags: URLSearchParams = arrived): string {
  if (!URL.canParse(href)) return href;
  const url = new URL(href);
  const { origin, pathname } = window.location;
  // A link within this page must stay a jump, not become a reload.
  const ours = url.origin === origin && url.pathname !== pathname;
  if (!ours && url.origin !== appUrl()) return href;
  tags.forEach((value, key) => {
    if (!url.searchParams.has(key)) url.searchParams.set(key, value);
  });
  return url.href;
}

/**
 * Sign-up still knows which campaign a visitor came from. Pages are static, so
 * the tags are added as a link is used, so a page opened in a new tab has them
 * too.
 */
export function carryCampaign(): () => void {
  arrived = readCampaign(window.location.search);
  if (arrived.size === 0) return () => {};
  const add = (event: Event) => {
    const link = event.target instanceof Element && event.target.closest('a');
    if (link) link.href = withCampaign(link.href);
  };
  // auxclick: the middle button. contextmenu: "Open in new tab".
  const events = ['click', 'auxclick', 'contextmenu'];
  events.forEach((name) => document.addEventListener(name, add, true));
  return () => events.forEach((name) => document.removeEventListener(name, add, true));
}
