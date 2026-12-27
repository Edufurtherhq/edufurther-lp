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

/** The app that sign-up and log-in links open. */
export function appUrl(raw = process.env.NEXT_PUBLIC_APP_URL): string {
  return httpsOrigin(raw || 'https://app.edufurther.org', 'NEXT_PUBLIC_APP_URL');
}
