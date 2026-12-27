import { appUrl, posthogHosts, siteIndexable, siteIsDev, siteUrl } from './env';

describe('siteUrl', () => {
  it('keeps the origin only', () => {
    expect(siteUrl({ SITE_URL: 'https://edufurther.org/path?x=1' }).href).toBe(
      'https://edufurther.org/',
    );
  });

  it('falls back to localhost off Vercel', () => {
    expect(siteUrl({}).origin).toBe('http://localhost:3000');
  });

  it('fails a Vercel build that has no SITE_URL', () => {
    expect(() => siteUrl({ VERCEL: '1' })).toThrow('SITE_URL is not set');
  });

  it('refuses plain http on a real host', () => {
    expect(() => siteUrl({ SITE_URL: 'http://edufurther.org' })).toThrow('https');
  });
});

describe('siteIsDev', () => {
  it('is on for next dev alone', () => {
    expect(siteIsDev({ NODE_ENV: 'development' })).toBe(true);
    for (const v of [undefined, 'production', 'test']) {
      expect(siteIsDev({ NODE_ENV: v })).toBe(false);
    }
  });
});

describe('siteIndexable', () => {
  it('is on only for the exact word true', () => {
    expect(siteIndexable({ SITE_INDEXABLE: 'true' })).toBe(true);
    for (const v of [undefined, '', 'false', '1', 'TRUE']) {
      expect(siteIndexable({ SITE_INDEXABLE: v })).toBe(false);
    }
  });
});

describe('posthogHosts', () => {
  it('is off without a host, and refuses a key with nowhere to send', () => {
    expect(posthogHosts({})).toBeNull();
    expect(posthogHosts({ NEXT_PUBLIC_POSTHOG_KEY: ' ' })).toBeNull();
    expect(() => posthogHosts({ NEXT_PUBLIC_POSTHOG_KEY: 'phc_x' })).toThrow('POSTHOG_HOST');
    expect(() => posthogHosts({ POSTHOG_HOST: 'http://example.com' })).toThrow('https');
  });

  it("finds PostHog Cloud's second host", () => {
    expect(posthogHosts({ POSTHOG_HOST: 'https://eu.i.posthog.com' })).toEqual({
      api: 'https://eu.i.posthog.com',
      assets: 'https://eu-assets.i.posthog.com',
    });
  });
});

describe('appUrl', () => {
  it('takes only an https address, or localhost', () => {
    expect(appUrl('https://staging.example.com/path')).toBe('https://staging.example.com');
    expect(appUrl('http://localhost:3001')).toBe('http://localhost:3001');
    expect(() => appUrl('http://example.com')).toThrow('https');
  });
});
