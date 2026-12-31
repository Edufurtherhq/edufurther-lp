import { amaka } from '@/test/people';
import { readMentors, readReviews, readSchools, readStats, readStories } from './backend';

const PHOTOS = 'https://files.example.com/storage/v1/object/public/profile-images/';
const fetchMock = vi.fn();
const answer = (body: unknown, status = 200) =>
  fetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status }));
const logged = vi.spyOn(console, 'error').mockImplementation(() => {});

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
  vi.stubEnv('BACKEND_URL', 'https://api.example.com');
  vi.stubEnv('EDGE_PROXY_SECRET', 'test-only');
  vi.stubEnv('PHOTO_STORAGE_URL', 'https://files.example.com');
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  fetchMock.mockReset();
  logged.mockClear();
});

const mentor = {
  slug: 'amaka-example',
  first_name: 'Amaka',
  last_name: 'Example',
  avatar_url: `${PHOTOS}a.webp`,
  avatar_focus: { x: 0.5, y: 0.3 },
  primary_study_country: 'Ireland',
  degree: "Master's",
  study_course: 'Public Health',
  institution: 'Alder University',
  offerings: [
    { slug: 'visa', display_name: 'Visa steps' },
    { slug: 'blank', display_name: null },
    { slug: 'funding', display_name: 'Funding' },
  ],
  top_award: 'Alder Scholarship',
  session_value: 4.8,
  review_count: 3,
  completed_sessions: 9,
  taking_bookings: true,
};
const review = {
  id: '1',
  quote: 'Clear and kind.',
  author: 'Tola A.',
  mentor_first_name: 'Amaka',
  mentor_institution: null,
  topic: null,
};

describe('a read', () => {
  it('sends the secret, never follows a redirect with it, and is kept ten minutes', async () => {
    answer({ sessions_held: 120 });
    expect((await readStats())?.sessionsHeld).toBe(120);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.example.com/api/v1/site/stats',
      expect.objectContaining({
        headers: { 'X-EduFurther-Proxy-Secret': 'test-only' },
        redirect: 'error',
        next: { revalidate: 600 },
      }),
    );
  });

  it('asks nothing while no backend is set', async () => {
    vi.stubEnv('BACKEND_URL', '');
    expect(await readStats()).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each([
    ['unreachable', () => fetchMock.mockRejectedValue(new TypeError('fetch failed'))],
    ['restarting', () => answer({}, 502)],
    ['busy', () => answer({}, 429)],
  ])('with the backend %s, a live page keeps what it last showed', async (_, set) => {
    vi.stubEnv('NODE_ENV', 'production');
    set();
    await expect(readStats()).rejects.toThrow('Backend read failed: /site/stats');
  });

  it('hides what a live backend refuses, so one missing read cannot freeze the page', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    answer({ detail: 'Not Found' }, 404);
    expect(await readReviews()).toEqual([]);
  });

  it.each([
    ['down', () => fetchMock.mockRejectedValue(new TypeError('fetch failed'))],
    ['refusing', () => answer({ detail: 'no' }, 403)],
    ['answering in another shape', () => answer(['?'])],
    ['answering with no list', () => answer({ data: 'soon' })],
  ])(
    'while building, with the backend %s, every section is empty and nothing throws',
    async (_, set) => {
      set();
      expect(await readReviews()).toEqual([]);
      set();
      expect(await readSchools()).toEqual([]);
      set();
      expect(await readMentors()).toEqual([]);
      set();
      expect((await readStats())?.sessionsHeld ?? null).toBeNull();
      expect(logged.mock.calls.flat().join(' ')).not.toContain('test-only');
    },
  );
});

describe('readMentors', () => {
  it('gives a card what it shows', async () => {
    answer({ data: [mentor] });
    expect(await readMentors()).toEqual([
      {
        handle: 'amaka-example',
        firstName: 'Amaka',
        name: 'Amaka Example',
        initials: 'AE',
        photo: `${PHOTOS}a.webp`,
        focus: { x: 0.5, y: 0.3 },
        country: 'Ireland',
        degree: "Master's",
        field: 'Public Health',
        school: 'Alder University',
        areas: ['Visa steps', 'Funding'],
        award: 'Alder Scholarship',
        rating: 4.8,
        reviews: 3,
        sessions: 9,
        nextFree: null,
      },
    ]);
  });

  it('puts a mentor with a free time soon before a newer one without', async () => {
    const next_available_at = new Date(Date.now() + 3_600_000).toISOString();
    const none = { ...mentor, next_available_at: null, next_available_state: 'none' };
    const free = {
      ...mentor,
      slug: 'free-example',
      next_available_at,
      next_available_state: 'open',
    };
    answer({ data: [none, free] });
    expect((await readMentors()).map((m) => m.handle)).toEqual(['free-example', 'amaka-example']);
    answer({
      data: [none, { ...free, next_available_at: null, next_available_state: 'refreshing' }],
    });
    expect((await readMentors()).map((m) => m.handle)).toEqual(['free-example', 'amaka-example']);
  });

  it('reads every page, and stops when a list never ends', async () => {
    const page = (slug: string, next_cursor: string | null) =>
      new Response(JSON.stringify({ data: [{ ...mentor, slug }], next_cursor }));
    fetchMock.mockResolvedValueOnce(page('one', 'a+b')).mockResolvedValueOnce(page('two', null));
    expect((await readMentors()).map((m) => m.handle)).toEqual(['one', 'two']);
    expect(fetchMock.mock.calls[1]![0]).toBe(
      'https://api.example.com/api/v1/mentors?limit=50&cursor=a%2Bb',
    );
    fetchMock.mockReset().mockImplementation(async () => page('again', 'same'));
    await readMentors();
    expect(fetchMock).toHaveBeenCalledTimes(10);
  });

  it('says new, not zero, for a mentor nobody has reviewed; and asks for the bare photo', async () => {
    answer({
      data: [{ ...mentor, session_value: 0, avatar_url: `${PHOTOS}a.webp?v=2` }],
    });
    const [found] = await readMentors();
    expect(found).toMatchObject({ rating: null, photo: `${PHOTOS}a.webp` });
  });

  it('says a country the way people do', async () => {
    answer({ data: [{ ...mentor, primary_study_country: 'Korea, Republic of' }] });
    expect((await readMentors())[0]!.country).toBe('South Korea');
  });

  it('leaves out who cannot be booked, puts photos first, and keeps to our own photo folder', async () => {
    answer({
      data: [
        { ...mentor, slug: 'elsewhere', avatar_url: 'https://evil.example/a.svg' },
        { ...mentor, slug: 'full', taking_bookings: false },
        { ...mentor, slug: 'bare', last_name: null, avatar_url: null, offerings: null },
        mentor,
        { first_name: 'No handle', taking_bookings: true },
      ],
    });
    const found = await readMentors();
    expect(found.map((m) => [m.handle, Boolean(m.photo)])).toEqual([
      ['amaka-example', true],
      ['elsewhere', false],
      ['bare', false],
    ]);
    expect(found[2]).toMatchObject({ name: 'Amaka', initials: 'A', areas: [] });
  });
});

describe('readStories', () => {
  it('adds the start of what a mentor says, on one line and in whole words', async () => {
    answer({ about_me: 'I moved.\n\nIt was hard.' });
    expect(await readStories([amaka])).toEqual([{ ...amaka, intro: 'I moved. It was hard.' }]);
    expect(fetchMock.mock.calls[0]![0]).toBe(
      'https://api.example.com/api/v1/mentors/amaka-example',
    );
    answer({ about_me: 'word '.repeat(100) });
    const [long] = await readStories([amaka]);
    expect(long!.intro).toMatch(/^(word )+word…$/);
    expect(long!.intro!.length).toBeLessThanOrEqual(281);
    answer({ about_me: ' ' });
    expect((await readStories([amaka]))[0]!.intro).toBeNull();
  });

  it('shows one mentor without their words, but keeps the last page when half are missing', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    const said = () => new Response(JSON.stringify({ about_me: 'Hello.' }));
    const down = () => new Response('', { status: 502 });
    const intros = async () => (await readStories([amaka, amaka, amaka])).map((m) => m.intro);
    fetchMock.mockResolvedValueOnce(said()).mockResolvedValueOnce(down());
    fetchMock.mockResolvedValueOnce(said());
    expect(await intros()).toEqual(['Hello.', null, 'Hello.']);
    fetchMock.mockResolvedValueOnce(said()).mockResolvedValueOnce(down());
    fetchMock.mockResolvedValueOnce(down());
    await expect(intros()).rejects.toThrow('Backend read failed: /mentors/amaka-example');
    expect(await readStories([])).toEqual([]);
  });
});

describe('short lists', () => {
  it('shows reviews from six up, and only whole ones', async () => {
    const six = Array.from({ length: 6 }, (_, i) => ({ ...review, id: `${i}` }));
    answer({ data: six });
    expect(await readReviews()).toHaveLength(6);
    answer({ data: [...six.slice(1), { ...review, quote: ' ' }] });
    expect(await readReviews()).toEqual([]);
  });

  it('shows schools from four up, each once', async () => {
    const names = ['Alder', 'Birch', 'Cedar', 'Dogwood'].map((name) => ({ name }));
    answer({ data: [...names, { name: 'Alder' }, { name: null }] });
    expect(await readSchools()).toEqual(['Alder', 'Birch', 'Cedar', 'Dogwood']);
    answer({ data: [...names.slice(1), { name: 'Birch' }] });
    expect(await readSchools()).toEqual([]);
  });
});
