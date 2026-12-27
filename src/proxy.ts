import { NextResponse, type NextRequest } from 'next/server';
import { posthogHosts } from '@/lib/config/env';

/**
 * Forwards /ingest to PostHog, and runs for nothing else: every page stays
 * static. The browser adds this site's cookies to a same-site call, so they and
 * the page's address are taken off before it leaves.
 */
export function proxy(request: NextRequest): NextResponse {
  const hosts = posthogHosts();
  if (!hosts) return new NextResponse(null, { status: 404 });
  const headers = new Headers(request.headers);
  for (const name of ['cookie', 'authorization', 'referer']) headers.delete(name);
  const { pathname, search } = request.nextUrl;
  const path = pathname.replace(/^\/ingest/i, '') || '/';
  const origin = path.startsWith('/static/') ? hosts.assets : hosts.api;
  return NextResponse.rewrite(new URL(path + search, origin), { request: { headers } });
}

export const config = {
  // In any case, as Next would route it: a spelling this missed would skip the stripping.
  matcher: '/:ingest([iI][nN][gG][eE][sS][tT])/:path*',
};
