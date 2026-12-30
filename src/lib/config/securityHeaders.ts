/**
 * Response headers for every route, applied by next.config.ts.
 *
 * script-src allows inline scripts because pages are static: Next's own inline
 * scripts differ per page, and a nonce would make every page render on request
 * (docs/adr/0001). Nothing on this site renders visitor-supplied HTML.
 */
type Options = {
  dev: boolean;
  indexable: boolean;
  /** The app's origin: a search sent before scripts load goes straight there. */
  app: string;
};

function contentSecurityPolicy({ dev, app }: Pick<Options, 'dev' | 'app'>): string {
  return [
    "default-src 'self'",
    // React's dev tools need eval; a production build never does.
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src 'self'${dev ? ' ws:' : ''}`,
    "object-src 'none'",
    "base-uri 'self'",
    `form-action 'self' ${app}`,
    "frame-ancestors 'none'",
  ].join('; ');
}

export function securityHeaders({ dev, indexable, app }: Options) {
  return [
    { key: 'Content-Security-Policy', value: contentSecurityPolicy({ dev, app }) },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
    // A header, not a robots.txt block: a crawler that may not fetch a page
    // never sees its noindex, and can still list the bare address.
    ...(indexable ? [] : [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]),
  ];
}
