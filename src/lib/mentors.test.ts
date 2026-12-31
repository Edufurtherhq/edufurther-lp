import { amaka, mentors, reviews } from '@/test/people';
import {
  busiest,
  inTurn,
  MENTORS_SHOWN,
  mostReviewed,
  reviewsOf,
  shownMentors,
  tellingReview,
  toTravellers,
} from './mentors';

it('sends the browser only the mentors it can pin, and only what it draws', () => {
  const sent = toTravellers(mentors);
  expect(sent.map((t) => t.country)).toEqual(['United Kingdom', 'Germany']);
  expect(Object.keys(sent[0]!)).toEqual(['handle', 'initials', 'photo', 'country', 'school']);
});

it('leads each mentor with what the fewest of those shown help with', () => {
  const helps = (handle: string, ...areas: string[]) => ({ ...amaka, handle, areas });
  const listed = [
    helps('a', 'Documents', 'Schools', 'Tests'),
    helps('b', 'Documents', 'Schools'),
    helps('c', 'Documents'),
    ...Array.from({ length: MENTORS_SHOWN }, (_, i) => helps(`more${i}`, 'Documents')),
  ];
  const shown = shownMentors(listed);
  expect(shown).toHaveLength(MENTORS_SHOWN);
  expect(shown.slice(0, 3).map((m) => m.areas)).toEqual([
    ['Tests', 'Schools', 'Documents'],
    ['Schools', 'Documents'],
    ['Documents'],
  ]);
});

describe('whose activity the Mentors page shows', () => {
  const held = (handle: string, sessions: number, nextFree = amaka.nextFree) => ({
    ...amaka,
    handle,
    sessions,
    nextFree,
  });

  const handles = (listed: (typeof amaka)[], about = reviews) =>
    busiest(listed, about).map(({ mentor }) => mentor.handle);
  /** Each with a name of their own, and a review that is theirs. */
  const told = (count: number) => {
    const listed = Array.from({ length: count }, (_, i) => ({
      ...held(`m${i}`, i + 1),
      firstName: `M${i}`,
    }));
    const about = listed.map(({ firstName, school }) => ({
      ...reviews[0]!,
      id: firstName,
      mentorFirstName: firstName,
      mentorSchool: school,
    }));
    return { listed, about };
  };

  it('is up to four of those who held the most, each with their own review', () => {
    const { listed, about } = told(6);
    expect(handles(listed, about)).toEqual(['m5', 'm4', 'm3', 'm2']);
    for (const { mentor, review } of busiest(listed, about))
      expect(review?.mentorFirstName).toBe(mentor.firstName);
  });

  it('is nobody who cannot be booked, held no session or has no review to show', () => {
    const { listed, about } = told(4);
    const [free, away, unsaid] = listed as [typeof amaka, typeof amaka, typeof amaka];
    const some = [free, { ...away, nextFree: null }, { ...unsaid, firstName: 'Other' }];
    expect(handles([...some, held('new', 0)], about)).toEqual(['m0']);
  });

  it('is whoever held the most, alone, when nobody has a review', () => {
    expect(handles([held('some', 5), held('most', 9)], [])).toEqual(['most']);
    expect(busiest([held('new', 0)], [])).toEqual([]);
  });

  it('shows a review only when the name and the school are both theirs', () => {
    const find = (who: typeof amaka) => reviewsOf(who, [who], reviews)[0];
    expect(find(amaka)?.mentorFirstName).toBe('Amaka');
    expect(find({ ...amaka, school: 'Birch College' })).toBeUndefined();
    // The review's own mentor has no school either: that is not a match.
    expect(find({ ...amaka, firstName: 'Noor', school: null })).toBeUndefined();
    // "Amaka Rose" is not Amaka.
    expect(find({ ...amaka, firstName: 'Amaka Rose' })).toBeUndefined();
  });

  it('shows no review when two mentors could be the one it is about', () => {
    const other = { ...amaka, handle: 'amaka-other' };
    expect(reviewsOf(amaka, [amaka, other], reviews)).toEqual([]);
    expect(mostReviewed([amaka, other], reviews)).toBeNull();
  });

  it('finds who has the most reviews, and puts the shortest first', () => {
    const quiet = { ...amaka, handle: 'quiet', firstName: 'Quiet' };
    const found = mostReviewed([quiet, amaka], reviews);
    expect(found?.mentor).toBe(amaka);
    const other = { ...amaka, handle: 'kofi', firstName: 'Kofi' };
    expect(mostReviewed([amaka, other], reviews, [amaka])?.mentor).toBe(other);
    expect(mostReviewed([amaka, quiet], reviews, [amaka])?.mentor).toBe(amaka);
    // Both are shown: whoever comes last there, not whoever has more.
    expect(reviewsOf(amaka, [amaka, other], reviews).length).toBeGreaterThan(0);
    expect(mostReviewed([amaka, other], reviews, [amaka, other])?.mentor).toBe(other);
    expect(mostReviewed([amaka, other], reviews, [other, amaka])?.mentor).toBe(amaka);
    const lengths = found!.reviews.map(({ quote }) => quote.length);
    expect(lengths).toEqual(lengths.toSorted((a, b) => a - b));
  });
});

describe('who comes first', () => {
  const DAY = 86_400_000;
  const now = Date.parse('2026-12-30T12:00:00Z');
  const inDays = (days: number) => new Date(now + days * DAY).toISOString();
  const one = (handle: string, nextFree: string | null = inDays(2), photo = amaka.photo) => ({
    ...amaka,
    handle,
    photo,
    nextFree,
  });
  const order = (...args: Parameters<typeof inTurn>) => inTurn(...args).map((m) => m.handle);

  it('puts a photo and a free time in two weeks first, then photos, then the rest', () => {
    const listed = [
      one('bare', inDays(1), null),
      one('busy', null),
      one('later', inDays(15)),
      one('soon', inDays(13)),
      one('unreadable', 'someday'),
    ];
    expect(order(listed, now)).toEqual(['soon', 'busy', 'later', 'unreadable', 'bare']);
    expect(order([], now)).toEqual([]);
  });

  it('keeps the place of a mentor whose next free time is being worked out', () => {
    const listed = [one('busy', null), one('booked', 'unknown'), one('soon')];
    expect(order(listed, now).at(-1)).toBe('busy');
  });

  // 8, 16 and 24: a turn as long as the row would never move the first of these.
  it.each([8, 10, 16, 24])(
    'with %i active: one order all day, other faces the next, and everyone leads in time',
    (active) => {
      const listed = Array.from({ length: active }, (_, i) => one(`m${i}`));
      const faces = (at: number) => order(listed, at).slice(0, 4);
      expect(faces(now + DAY / 4)).toEqual(faces(now));
      expect(faces(now + DAY).filter((m) => faces(now).includes(m))).toEqual([]);
      const week = Array.from({ length: 7 }, (_, day) => faces(now + day * DAY)).flat();
      expect(new Set(week).size).toBe(active);
    },
  );
});

describe('tellingReview', () => {
  const said = (quote: string, topic: string | null = null) => ({
    ...reviews[0]!,
    id: quote,
    quote,
    topic,
  });
  const short = said('Clear.', 'Scholarship guidance');
  const full = said('They told me what a scholarship committee looks for.');
  const endless = said('On and on. '.repeat(40), 'Scholarship guidance');
  const cutOff = said('They told me how to win a scholarship, and we share the same backgrou');
  const other = said('They helped me with my visa, step by step, and it worked.', 'Visa steps');

  it('is the fullest on the subject, by its topic or its own words', () => {
    expect(tellingReview([other, short, full], /scholarship/i)).toBe(full);
    expect(tellingReview([other, short], /scholarship/i)).toBe(short);
  });
  it('leaves out one that is cut off, or too long to read whole', () => {
    expect(tellingReview([endless, cutOff, short], /scholarship/i)).toBe(short);
  });
  it('is nothing when nobody wrote about it', () => {
    expect(tellingReview([other, cutOff], /scholarship/i)).toBeNull();
    expect(tellingReview([], /scholarship/i)).toBeNull();
  });
});
