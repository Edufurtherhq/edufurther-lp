import type { Mentor } from '@/lib/backend';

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
