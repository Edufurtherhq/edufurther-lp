/**
 * The analytics answer, asked once across the app and this site: one cookie on
 * .edufurther.org that both read and write.
 *
 *   ef_consent=<version>.<1|0>.<unix milliseconds>[.<method>]
 *
 * The format and version are the app's (edufurther-app src/lib/analytics/consent.ts).
 * Change neither here alone, or people are asked twice.
 */
export const CONSENT_VERSION = '2026-11-22';
export const CONSENT_COOKIE = 'ef_consent';

/** Twelve months, then asked again. */
const MAX_AGE_S = 365 * 24 * 60 * 60;

/** Which button gave the answer. The app also writes `settings`. */
export type ConsentMethod = 'accept' | 'decline' | 'close';
export type ConsentAnswer = { granted: boolean };

const SHAPE = /^([A-Za-z0-9-]{1,32})\.([01])\.\d{1,15}(?:\.[a-z]{1,16})?$/;

/** The answer to the text in force. Any other value counts as unanswered. */
export function parseConsent(raw: string | undefined): ConsentAnswer | null {
  const m = SHAPE.exec(raw ?? '');
  return m && m[1] === CONSENT_VERSION ? { granted: m[2] === '1' } : null;
}

/** Shared with the app on the real domain; this host only anywhere else. */
export function cookieDomain(host: string): string | null {
  const h = host.toLowerCase();
  return h === 'edufurther.org' || h.endsWith('.edufurther.org') ? '.edufurther.org' : null;
}

export function readConsent(): ConsentAnswer | null {
  const found = document.cookie.split('; ').find((c) => c.startsWith(`${CONSENT_COOKIE}=`));
  return parseConsent(found?.slice(CONSENT_COOKIE.length + 1));
}

export function writeConsent(method: ConsentMethod, now = Date.now()): ConsentAnswer {
  const granted = method === 'accept';
  const { hostname, protocol } = window.location;
  const domain = cookieDomain(hostname);
  document.cookie = [
    `${CONSENT_COOKIE}=${CONSENT_VERSION}.${granted ? 1 : 0}.${now}.${method}`,
    'Path=/',
    `Max-Age=${MAX_AGE_S}`,
    'SameSite=Lax',
    ...(domain ? [`Domain=${domain}`] : []),
    ...(protocol === 'https:' ? ['Secure'] : []),
  ].join('; ');
  return { granted };
}
