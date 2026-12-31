import type { Mentor, Review } from '@/lib/backend';

/** How many mentor cards a page shows. */
export const MENTORS_SHOWN = 8;
/** How far the turn moves each day: as many as the smallest group of faces on a page. */
const TURN = 4;
const DAY_MS = 86_400_000;
const FREE_WITHIN_DAYS = 14;

/** Can be booked in the next two weeks, or was just booked and is still being worked out. */
export const isFreeSoon = ({ nextFree }: Pick<Mentor, 'nextFree'>, now = Date.now()) =>
  nextFree !== null &&
  (nextFree === 'unknown' || Date.parse(nextFree) <= now + FREE_WITHIN_DAYS * DAY_MS);

/**
 * Who comes first (owner, 30 Dec 2026): mentors with a photo and a free time in the next two
 * weeks. They take turns, the next few leading each UTC day, or sooner if someone joins or
 * leaves them. One just booked keeps their place. Then the others with a photo, then those
 * without one, each in the order given.
 */
export function inTurn(listed: readonly Mentor[], now = Date.now()): Mentor[] {
  const isActive = (mentor: Mentor) => mentor.photo !== null && isFreeSoon(mentor, now);
  const active = listed.filter(isActive);
  const others = listed.filter((one) => !isActive(one));
  const first = active.length && (Math.floor(now / DAY_MS) * TURN) % active.length;
  return [
    ...active.slice(first),
    ...active.slice(0, first),
    ...others.filter(({ photo }) => photo),
    ...others.filter(({ photo }) => !photo),
  ];
}

/**
 * The mentors a page shows, each leading with what the fewest of them help with. Nearly all
 * help with documents, so in the backend's order every card would say the same.
 */
export function shownMentors(mentors: readonly Mentor[]): Mentor[] {
  const shown = mentors.slice(0, MENTORS_SHOWN);
  const helping = (area: string) => shown.filter(({ areas }) => areas.includes(area)).length;
  return shown.map((mentor) => ({
    ...mentor,
    areas: mentor.areas.toSorted((a, b) => helping(a) - helping(b)),
  }));
}

/**
 * What mentees wrote about them. A review names its mentor only by first name and school, so
 * with two listed mentors who share both, nobody can say whose it is.
 */
export function reviewsOf(
  { firstName, school }: Mentor,
  mentors: readonly Mentor[],
  reviews: readonly Review[],
): readonly Review[] {
  const alike = mentors.filter((one) => one.firstName === firstName && one.school === school);
  if (school === null || alike.length > 1) return [];
  return reviews.filter((one) => one.mentorFirstName === firstName && one.mentorSchool === school);
}

/** How many take turns in the opening of the Mentors page: about a minute of them. */
const MOST_BUSY = 4;
/**
 * Who has held the most sessions, of those who can be booked and have a review to show, and
 * that review. When nobody has one: whoever held the most, alone.
 */
export function busiest(mentors: readonly Mentor[], reviews: readonly Review[]) {
  const busy = mentors
    .filter((mentor) => mentor.sessions > 0 && isFreeSoon(mentor))
    .toSorted((a, b) => b.sessions - a.sessions)
    .map((mentor) => ({ mentor, review: reviewsOf(mentor, mentors, reviews)[0] ?? null }));
  const told = busy.filter(({ review }) => review);
  return told.length > 0 ? told.slice(0, MOST_BUSY) : busy.slice(0, 1);
}

/** The quickest to read first. */
export const shortestFirst = (reviews: readonly Review[]) =>
  reviews.toSorted((a, b) => a.quote.length - b.quote.length);

/**
 * The mentor with the most reviews to show, and those, the shortest first. Null: nobody has one.
 * `shown` are already on the page, in that order: they come up again only when nobody else has
 * a review, and then the last of them, whom people have seen least.
 */
export const mostReviewed = (
  mentors: readonly Mentor[],
  reviews: readonly Review[],
  shown: readonly Mentor[] = [],
) => {
  const lateness = (mentor: Mentor) =>
    shown.includes(mentor) ? shown.indexOf(mentor) : shown.length;
  return (
    mentors
      .map((mentor) => ({
        mentor,
        reviews: shortestFirst(reviewsOf(mentor, mentors, reviews)),
      }))
      .filter((one) => one.reviews.length > 0)
      .toSorted(
        (a, b) => lateness(b.mentor) - lateness(a.mentor) || b.reviews.length - a.reviews.length,
      )[0] ?? null
  );
};

/** The longest one people will still read whole, by itself. */
const LONGEST_ALONE = 240;
/** Some reviews were cut off as they were saved, in the middle of a word. */
const FINISHED = /[.!?]["'”’)]*$/;
/**
 * The fullest one about something, fit to stand alone. Most reviews come without a topic, so
 * its own words count too. Null: nobody wrote one.
 */
export function tellingReview(reviews: readonly Review[], about: RegExp): Review | null {
  const fit = reviews.filter(
    ({ topic, quote }) =>
      quote.length <= LONGEST_ALONE &&
      FINISHED.test(quote.trim()) &&
      about.test(`${topic ?? ''} ${quote}`),
  );
  return shortestFirst(fit).at(-1) ?? null;
}

/** Whose mentee wrote it. */
export const mentoredBy = ({ mentorFirstName, mentorSchool }: Review) =>
  `Mentored by ${mentorFirstName} · ${mentorSchool ?? 'EduFurther mentor'}`;

/** What is known of a line, joined. */
export const join = (parts: (string | null)[], by: string) => parts.filter(Boolean).join(by);

/** Their degree and field: "Ph.D, Chemistry". Empty when a profile has neither. */
export const studyOf = ({ degree, field }: Pick<Mentor, 'degree' | 'field'>) =>
  join([degree, field], ', ');

/** The same and where: "Ph.D, Chemistry · Tulane University". */
export const studyAt = (mentor: Pick<Mentor, 'degree' | 'field' | 'school'>) =>
  join([studyOf(mentor), mentor.school], ' · ');

/** Someone in a drawn scene, with their live profile if they are listed. */
export type WithProfile<T> = T & { listed?: Mentor };
export const withProfile =
  (mentors: readonly Mentor[]) =>
  <T extends { handle: string }>(who: T): WithProfile<T> => ({
    ...who,
    listed: mentors.find(({ handle }) => handle === who.handle),
  });

/** A mentor in a row of faces. */
export const toFaces = (mentors: readonly Mentor[]) =>
  mentors.map(({ handle, initials, photo }) => ({ id: handle, initials, src: photo }));

/**
 * Those with a face and a country to pin, and only what a map draws: it runs in the browser. The pin says
 * the country on the flat map, whose school can be in another one, and the school on the globe.
 */
export const toTravellers = (mentors: readonly Mentor[]) =>
  mentors.flatMap(({ handle, initials, photo, country, school }) =>
    photo && country ? [{ handle, initials, photo, country, school }] : [],
  );
