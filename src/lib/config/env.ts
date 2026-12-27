import { httpsOrigin } from './httpsOrigin';

/**
 * Server settings. Nothing here is NEXT_PUBLIC_, so no value can reach the
 * browser bundle. What the browser may know is in publicEnv.ts.
 */
type Env = Record<string, string | undefined>;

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
