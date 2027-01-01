import {
  appUrl,
  backend,
  formOn,
  keepsLastPage,
  menteesIntroOn,
  photoFolder,
  posthogHosts,
  quotePhotos,
  siteIndexable,
  siteIsDev,
  siteUrl,
} from './env';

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

describe('backend', () => {
  const EDGE_PROXY_SECRET = 'test-only';

  it('is off without an address, and refuses one without its secret', () => {
    expect(backend({ EDGE_PROXY_SECRET })).toBeNull();
    expect(() => backend({ BACKEND_URL: 'https://api.example.com' })).toThrow('EDGE_PROXY_SECRET');
  });

  it('refuses a badly pasted secret without repeating it', () => {
    const paste = () => backend({ BACKEND_URL: 'https://a.example', EDGE_PROXY_SECRET: 'ab\ncd' });
    expect(paste).toThrow('EDGE_PROXY_SECRET is not one plain word.');
  });

  it('never sends the secret in the clear', () => {
    expect(() => backend({ BACKEND_URL: 'http://api.example.com', EDGE_PROXY_SECRET })).toThrow(
      'https',
    );
    expect(backend({ BACKEND_URL: 'https://api.example.com/x', EDGE_PROXY_SECRET })).toEqual({
      origin: 'https://api.example.com',
      secret: 'test-only',
    });
  });
});

describe('keepsLastPage', () => {
  it('is on for a live server alone', () => {
    expect(keepsLastPage({ NODE_ENV: 'production' })).toBe(true);
    expect(keepsLastPage({ NODE_ENV: 'production', NEXT_PHASE: 'phase-production-build' })).toBe(
      false,
    );
    expect(keepsLastPage({ NODE_ENV: 'development' })).toBe(false);
  });
});

describe('photoFolder', () => {
  it('is one folder on one host, or nothing', () => {
    expect(photoFolder({})).toBeNull();
    expect(photoFolder({ PHOTO_STORAGE_URL: 'https://files.example.com/' })).toBe(
      'https://files.example.com/storage/v1/object/public/profile-images/',
    );
  });
});

describe('quotePhotos', () => {
  const PHOTO_STORAGE_URL = 'https://files.example.com';
  it('finds each photo in the one folder, with the point to keep in view', () => {
    const QUOTE_PHOTOS = 'ada-obi=users/a1/one.jpg@0.487,0.361 kofi=two.jpg@1,0';
    expect(quotePhotos({ PHOTO_STORAGE_URL, QUOTE_PHOTOS })).toEqual({
      'ada-obi': {
        photo: `${photoFolder({ PHOTO_STORAGE_URL })}users/a1/one.jpg`,
        focus: { x: 0.487, y: 0.361 },
      },
      kofi: { photo: `${photoFolder({ PHOTO_STORAGE_URL })}two.jpg`, focus: { x: 1, y: 0 } },
    });
  });

  it('is nobody without the setting or the folder', () => {
    expect(quotePhotos({ PHOTO_STORAGE_URL })).toEqual({});
    expect(quotePhotos({ QUOTE_PHOTOS: 'kofi=two.jpg@1,0' })).toEqual({});
  });

  it.each(['kofi=two.jpg', 'kofi=two.jpg@1.9,0', 'kofi=../two.jpg@1,0', 'kofi=a/../two.jpg@1,0'])(
    'says when it is written wrong: %s',
    (QUOTE_PHOTOS) => {
      expect(() => quotePhotos({ PHOTO_STORAGE_URL, QUOTE_PHOTOS })).toThrow('QUOTE_PHOTOS');
    },
  );
});

describe('appUrl', () => {
  it('takes only an https address, or localhost', () => {
    expect(appUrl('https://staging.example.com/path')).toBe('https://staging.example.com');
    expect(appUrl('http://localhost:3001')).toBe('http://localhost:3001');
    expect(() => appUrl('http://example.com')).toThrow('https');
  });

  it('never falls back to production on a preview', () => {
    expect(() => appUrl('', { VERCEL_ENV: 'preview' })).toThrow('NEXT_PUBLIC_APP_URL');
    expect(appUrl('', { VERCEL_ENV: 'production' })).toBe('https://app.edufurther.org');
  });
});

it('shows a form only once its setting says so', () => {
  expect(formOn('nomination', {})).toBe(false);
  expect(formOn('nomination', { NOMINATIONS_ENABLED: 'true' })).toBe(true);
  expect(formOn('paid_interest', { NOMINATIONS_ENABLED: 'true' })).toBe(false);
});

it('opens Mentees with its question unless told not to', () => {
  expect(menteesIntroOn({})).toBe(true);
  expect(menteesIntroOn({ MENTEES_INTRO_ENABLED: 'false' })).toBe(false);
});
