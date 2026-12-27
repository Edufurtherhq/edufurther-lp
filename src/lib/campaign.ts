import { appUrl } from '@/lib/config/publicEnv';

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

/** The same link with the tags added. Any address outside the app is left alone. */
export function withCampaign(href: string, tags: URLSearchParams): string {
  if (!URL.canParse(href)) return href;
  const url = new URL(href);
  if (url.origin !== appUrl()) return href;
  tags.forEach((value, key) => {
    if (!url.searchParams.has(key)) url.searchParams.set(key, value);
  });
  return url.href;
}

/**
 * Sign-up still knows which campaign a visitor came from. Pages are static, so
 * the tags are added as a link is used. They live in memory: nothing is stored.
 */
export function carryCampaign(): () => void {
  const tags = readCampaign(window.location.search);
  if (tags.size === 0) return () => {};
  const add = (event: Event) => {
    const link = event.target instanceof Element && event.target.closest('a');
    if (link) link.href = withCampaign(link.href, tags);
  };
  // auxclick: the middle button. contextmenu: "Open in new tab".
  const events = ['click', 'auxclick', 'contextmenu'];
  events.forEach((name) => document.addEventListener(name, add, true));
  return () => events.forEach((name) => document.removeEventListener(name, add, true));
}
