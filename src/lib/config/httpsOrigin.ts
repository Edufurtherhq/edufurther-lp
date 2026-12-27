/** An address from the environment, as an origin. https only, so no link or canonical is ever sent in the clear. */
export function httpsOrigin(raw: string, name: string): string {
  const url = new URL(raw);
  if (url.protocol !== 'https:' && url.hostname !== 'localhost') {
    throw new Error(`${name} must be https.`);
  }
  return url.origin;
}
