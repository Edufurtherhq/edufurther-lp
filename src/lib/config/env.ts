/**
 * The one place this site reads its environment. Server only: nothing here is
 * NEXT_PUBLIC_, so no value can reach the browser bundle.
 */
type Env = Record<string, string | undefined>;

/** This site's own origin. Vercel builds must set it, or canonical links would say localhost. */
export function siteUrl(env: Env = process.env): URL {
  const raw = env.SITE_URL;
  if (!raw) {
    if (env.VERCEL) throw new Error('SITE_URL is not set for this Vercel environment.');
    return new URL('http://localhost:3000');
  }
  const url = new URL(raw);
  if (url.protocol !== 'https:' && url.hostname !== 'localhost') {
    throw new Error('SITE_URL must be https.');
  }
  return new URL(url.origin);
}

/** Running under `next dev`, whose tooling needs a looser policy than any build. */
export function siteIsDev(env: Env = process.env): boolean {
  return env.NODE_ENV === 'development';
}

/** Search engines may list this deployment. Set on the production project only. */
export function siteIndexable(env: Env = process.env): boolean {
  return env.SITE_INDEXABLE === 'true';
}
