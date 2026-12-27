/**
 * What the browser may know. Each name is written out in full, because Next
 * swaps the text at build time. Secrets and server settings are in env.ts.
 */
export function appUrl(raw = process.env.NEXT_PUBLIC_APP_URL): string {
  const url = new URL(raw || 'https://app.edufurther.org');
  if (url.protocol !== 'https:' && url.hostname !== 'localhost') {
    throw new Error('NEXT_PUBLIC_APP_URL must be https.');
  }
  return url.origin;
}
