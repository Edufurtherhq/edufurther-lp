import { amaka, mentors } from '@/test/people';
import { inTurn, MENTORS_SHOWN, toTravellers } from './mentors';

it('sends the browser only the mentors it can pin, and only what it draws', () => {
  const sent = toTravellers(mentors);
  expect(sent.map((t) => t.country)).toEqual(['United Kingdom', 'Germany']);
  expect(Object.keys(sent[0]!)).toEqual(['handle', 'initials', 'photo', 'country']);
});

describe('who comes first', () => {
  const DAY = 86_400_000;
  const now = Date.parse('2026-12-30T12:00:00Z');
  const inDays = (days: number) => new Date(now + days * DAY).toISOString();
  const one = (handle: string, nextFree: string | null = inDays(2), photo = amaka.photo) => ({
    mentor: { ...amaka, handle, photo },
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

  it('keeps one order all day, changes it the next, and gives every active mentor a turn', () => {
    const listed = Array.from({ length: 10 }, (_, i) => one(`m${i}`));
    const shown = (at: number) => order(listed, at).slice(0, MENTORS_SHOWN);
    expect(shown(now + DAY / 4)).toEqual(shown(now));
    expect(shown(now + DAY).filter((m) => shown(now).includes(m))).toEqual([]);
    const week = Array.from({ length: 5 }, (_, day) => shown(now + day * DAY)).flat();
    expect(new Set(week).size).toBe(10);
  });
});
