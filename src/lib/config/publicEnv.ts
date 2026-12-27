import { httpsOrigin } from './httpsOrigin';

/**
 * What the browser may know. Each name is written out in full, because Next
 * swaps the text at build time. Secrets and server settings are in env.ts.
 */
export function appUrl(raw = process.env.NEXT_PUBLIC_APP_URL): string {
  return httpsOrigin(raw || 'https://app.edufurther.org', 'NEXT_PUBLIC_APP_URL');
}
