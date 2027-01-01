import type { QuotePhoto } from '@/lib/photo';
import type { RequestKind } from '@/lib/siteRequests';

/**
 * The one place this site reads its environment. Server settings come in
 * through `env`, so in the browser they are simply missing. A NEXT_PUBLIC_ name
 * is written out in full, because Next swaps that text at build time.
 */
type Env = Record<string, string | undefined>;

/** An address from the environment, as an origin. https only, so no link or canonical is ever sent in the clear. */
function httpsOrigin(raw: string, name: string): string {
  const url = new URL(raw);
  if (url.protocol !== 'https:' && url.hostname !== 'localhost') {
    throw new Error(`${name} must be https.`);
  }
  return url.origin;
}

/** This site's own origin. Vercel builds must set it, or canonical links would say localhost. */
export function siteUrl(env: Env = process.env): URL {
  const raw = env.SITE_URL;
  if (!raw) {
    if (env.VERCEL) throw new Error('SITE_URL is not set for this Vercel environment.');
    return new URL('http://localhost:3000');
  }
  return new URL(httpsOrigin(raw, 'SITE_URL'));
}

/** Running under `next dev`, whose tooling needs a looser policy than any build. */
export function siteIsDev(env: Env = process.env): boolean {
  return env.NODE_ENV === 'development';
}

/** Search engines may list this deployment. Set on the production project only. */
export function siteIndexable(env: Env = process.env): boolean {
  return env.SITE_INDEXABLE === 'true';
}

/**
 * PostHog's public project key: it only names the project. Without it nothing
 * is measured and the cookie banner never shows. Production launches without it:
 * the privacy policy promises analytics with no cookies, and a yes in the banner
 * sets them, so one of the two changes before the key goes in (owner, 2026-12-30).
 */
export const posthogKey = (): string => process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim() ?? '';

/** Where the /ingest path is forwarded, or null while analytics is off. */
export function posthogHosts(env: Env = process.env): { api: string; assets: string } | null {
  const raw = env.POSTHOG_HOST?.trim();
  if (!raw) {
    if (env.NEXT_PUBLIC_POSTHOG_KEY?.trim())
      throw new Error('POSTHOG_HOST is not set, but its key is.');
    return null;
  }
  const api = httpsOrigin(raw, 'POSTHOG_HOST');
  // PostHog Cloud keeps its files on a second host: eu.i becomes eu-assets.i.
  return { api, assets: api.replace(/^(https:\/\/[a-z0-9-]+)(\.i\.posthog\.com)$/, '$1-assets$2') };
}

/**
 * The backend and the secret it asks of every caller. Null until its address is
 * set: the sections it feeds stay hidden.
 */
export function backend(env: Env = process.env): { origin: string; secret: string } | null {
  const raw = env.BACKEND_URL?.trim();
  if (!raw) return null;
  const secret = env.EDGE_PROXY_SECRET?.trim();
  if (!secret) throw new Error('EDGE_PROXY_SECRET is not set, but BACKEND_URL is.');
  // fetch refuses a header with a line break in it, and prints the value as it does.
  if (!/^[\x21-\x7e]+$/.test(secret)) throw new Error('EDGE_PROXY_SECRET is not one plain word.');
  return { origin: httpsOrigin(raw, 'BACKEND_URL'), secret };
}

/** A live page is being built again, so there is a last good one to keep. Not so in a build or next dev. */
export function keepsLastPage(env: Env = process.env): boolean {
  return env.NODE_ENV === 'production' && env.NEXT_PHASE !== 'phase-production-build';
}

/** The one folder mentor photos may load from. Null: everyone shows initials. */
export function photoFolder(env: Env = process.env): string | null {
  const raw = env.PHOTO_STORAGE_URL?.trim();
  if (!raw) return null;
  return `${httpsOrigin(raw, 'PHOTO_STORAGE_URL')}/storage/v1/object/public/profile-images/`;
}

/** One part of 1, as a photo's focus is written. */
const PART = String.raw`(0(?:\.\d+)?|1(?:\.0+)?)`;
/** Folders and a file, and never "..", which would leave the photo folder. */
const QUOTE_PHOTO = new RegExp(
  String.raw`^([a-z0-9-]+)=((?:[\w-]+/)*[\w-]+\.\w+)@${PART},${PART}$`,
);

/**
 * Photos of those quoted whose profiles are not public, by handle, from `handle=path@x,y` with a
 * space between people. Here and not in the code: the path names an account, and a person can ask
 * for their photo to go without a code change.
 */
export function quotePhotos(env: Env = process.env): Readonly<Record<string, QuotePhoto>> {
  const folder = photoFolder(env);
  const people = env.QUOTE_PHOTOS?.trim();
  if (!folder || !people) return {};
  return Object.fromEntries(
    people.split(/\s+/).map((person) => {
      const [, handle, path, x, y] = QUOTE_PHOTO.exec(person) ?? [];
      if (!handle) throw new Error('QUOTE_PHOTOS is not written as handle=path@x,y.');
      return [handle, { photo: `${folder}${path}`, focus: { x: Number(x), y: Number(y) } }];
    }),
  );
}

/** The Mentees page's opening. On unless this says false, so it can go without a code change. */
export const menteesIntroOn = (env: Env = process.env): boolean =>
  env.MENTEES_INTRO_ENABLED !== 'false';

/** The forms that can be switched off, each with the part of the page it is in. Server only. */
const SWITCHES = {
  partner: 'PARTNER_FORM_ENABLED',
  nomination: 'NOMINATIONS_ENABLED',
  paid_interest: 'PAID_TEASER_ENABLED',
} as const satisfies Record<RequestKind, string>;
/** Off unless its setting says true: each goes on once a test of it has arrived. */
export const formOn = (kind: RequestKind, env: Env = process.env): boolean =>
  env[SWITCHES[kind]] === 'true';

/** Where the app lives. Also what the drawn browser windows show, on staging too. */
export const APP_HOST = 'app.edufurther.org';

/** The app that sign-up and log-in links open. A preview must name one, or its links would open production. */
export function appUrl(raw = process.env.NEXT_PUBLIC_APP_URL, env: Env = process.env): string {
  if (!raw && env.VERCEL_ENV === 'preview')
    throw new Error('NEXT_PUBLIC_APP_URL is not set for this Vercel environment.');
  return httpsOrigin(raw || `https://${APP_HOST}`, 'NEXT_PUBLIC_APP_URL');
}
