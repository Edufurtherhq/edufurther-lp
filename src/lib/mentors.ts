import type { Mentor } from '@/lib/backend';

/** How many mentor cards a page shows. */
export const MENTORS_SHOWN = 4;
const DAY_MS = 86_400_000;
const FREE_WITHIN_DAYS = 14;

/**
 * A listed mentor, and when they can next be booked. Null: nothing free. 'unknown': the backend
 * is still working it out, as it does for a few minutes after each booking.
 */
export type Listed = { mentor: Mentor; nextFree: string | null };

/**
 * Who comes first (owner, 30 Dec 2026): mentors with a photo and a free time in the next two
 * weeks. They take turns, the next few leading each UTC day, or sooner if someone joins or
 * leaves them. One just booked keeps their place. Then the others with a photo, then those
 * without one, each in the order given.
 */
export function inTurn(listed: readonly Listed[], now = Date.now()): Mentor[] {
  const until = now + FREE_WITHIN_DAYS * DAY_MS;
  const isActive = ({ mentor, nextFree }: Listed) =>
    mentor.photo !== null &&
    nextFree !== null &&
    (nextFree === 'unknown' || Date.parse(nextFree) <= until);
  const active = listed.filter(isActive);
  const others = listed.filter((one) => !isActive(one));
  const first = active.length && (Math.floor(now / DAY_MS) * MENTORS_SHOWN) % active.length;
  return [
    ...active.slice(first),
    ...active.slice(0, first),
    ...others.filter(({ mentor }) => mentor.photo),
    ...others.filter(({ mentor }) => !mentor.photo),
  ].map(({ mentor }) => mentor);
}

/** A mentor in a row of faces. */
export const toFaces = (mentors: readonly Mentor[]) =>
  mentors.map(({ handle, initials, photo }) => ({ id: handle, initials, src: photo }));

/**
 * Those the route map can pin, and only what it draws: it runs in the browser. The pin says
 * the country, not the school: a mentor's school can be in another one.
 */
export const toTravellers = (mentors: readonly Mentor[]) =>
  mentors.flatMap(({ handle, initials, photo, country }) =>
    photo && country ? [{ handle, initials, photo, country }] : [],
  );
