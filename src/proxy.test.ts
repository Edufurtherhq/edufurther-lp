// @vitest-environment node
import { NextRequest } from 'next/server';
import { proxy } from './proxy';

afterEach(() => vi.unstubAllEnvs());

const call = (path: string) =>
  proxy(
    new NextRequest(`https://edufurther.org${path}`, {
      method: 'POST',
      headers: {
        cookie: 'ef_consent=x',
        referer: 'https://edufurther.org/?email=a',
        accept: '*/*',
      },
    }),
  );
const target = (path: string) => call(path).headers.get('x-middleware-rewrite');

it('forwards to PostHog without our cookies or the page address', () => {
  vi.stubEnv('POSTHOG_HOST', 'https://eu.i.posthog.com');
  expect(target('/ingest/e/?v=1')).toBe('https://eu.i.posthog.com/e/?v=1');
  expect(target('/INGEST/static/a.js')).toBe('https://eu-assets.i.posthog.com/static/a.js');
  expect(target('/ingest//evil.com/x.js')).toBe('https://eu.i.posthog.com//evil.com/x.js');
  const kept = call('/ingest/e/').headers.get('x-middleware-override-headers')?.split(',');
  expect(kept).toContain('accept');
  expect(kept).not.toContain('cookie');
  expect(kept).not.toContain('referer');
});

it('is not there while analytics is off', () => {
  vi.stubEnv('POSTHOG_HOST', '');
  expect(call('/ingest/e/').status).toBe(404);
});
