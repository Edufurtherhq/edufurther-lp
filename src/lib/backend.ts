import 'server-only';
import { backend, keepsLastPage, photoFolder } from '@/lib/config/env';
import { atLeast, MINIMUMS, type SiteStats } from '@/lib/format';
import { inTurn } from '@/lib/mentors';

/**
 * Every read of the backend, on the server only. A visitor never sees an error:
 * - down for a moment, while a live page is built again: the last good page stays up;
 * - refused, too short, or down during a build: the answer is empty and its section hides.
 */

/** Pages are built again at most every ten minutes, as often as the backend counts. */
const REVALIDATE_SECONDS = 600;
const TIMEOUT_MS = 5000;

export type Mentor = {
  handle: string;
  firstName: string;
  name: string;
  initials: string;
  photo: string | null;
  /** The point of the photo to keep in view, 0 to 1 from the top left. */
  focus: { x: number; y: number } | null;
  country: string | null;
  degree: string | null;
  field: string | null;
  school: string | null;
  /** What they help with, in the backend's order. */
  areas: readonly string[];
  /** The scholarship or funding they are proudest of. */
  award: string | null;
  /** Out of 5. Null when nobody has reviewed them yet. */
  rating: number | null;
  reviews: number;
  sessions: number;
  /**
   * When they can next be booked. Null: nothing free. 'unknown': the backend is still working
   * it out, as it does for a few minutes after each booking.
   */
  nextFree: string | null;
};

/** A mentor with the start of what they say about themselves. */
export type MentorStory = Mentor & { intro: string | null };

export type Review = {
  id: string;
  quote: string;
  author: string;
  mentorFirstName: string;
  mentorSchool: string | null;
  topic: string | null;
};

type Row = Record<string, unknown>;
const isRow = (v: unknown): v is Row => typeof v === 'object' && v !== null && !Array.isArray(v);
const rows = (body: unknown): Row[] =>
  isRow(body) && Array.isArray(body.data) ? body.data.filter(isRow) : [];
const text = (v: unknown): string | null => (typeof v === 'string' && v.trim()) || null;
const number = (v: unknown): number | null =>
  typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : null;

/** Worth asking again later. Any other refusal is an answer: this read is not to be had. */
const isPassing = (status: number) => status >= 500 || status === 408 || status === 429;

async function read(path: string): Promise<unknown> {
  const api = backend();
  if (!api) return null;
  let failure: string;
  let passing = true;
  try {
    const response = await fetch(`${api.origin}/api/v1${path}`, {
      headers: { 'X-EduFurther-Proxy-Secret': api.secret },
      // Followed, a redirect would carry the secret to another address.
      redirect: 'error',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (response.ok) return await response.json();
    failure = `HTTP ${response.status}`;
    passing = isPassing(response.status);
  } catch (error) {
    failure = String(error);
  }
  // Thrown, it makes Next keep serving the page it has.
  if (passing && keepsLastPage()) throw new Error(`Backend read failed: ${path}: ${failure}`);
  console.error(`Backend read failed, left off the page: ${path}: ${failure}`);
  return null;
}

export async function readStats(): Promise<SiteStats | null> {
  const body = await read('/site/stats');
  if (!isRow(body)) return null;
  return {
    communityMembers: number(body.community_members),
    mentoringMinutes: number(body.mentoring_minutes),
    sessionsHeld: number(body.sessions_held),
    menteesHelped: number(body.mentees_helped),
    averageRating: number(body.average_rating),
    ratingCount: number(body.rating_count),
    originCountries: number(body.origin_countries),
    goalCountries: number(body.goal_countries),
    mentorCountries: number(body.mentor_countries),
    mentorUniversities: number(body.mentor_universities),
  };
}

export async function readReviews(): Promise<readonly Review[]> {
  const reviews = rows(await read('/site/reviews?limit=24')).flatMap((row): Review[] => {
    const id = text(row.id);
    const quote = text(row.quote);
    const author = text(row.author);
    const mentorFirstName = text(row.mentor_first_name);
    if (!id || !quote || !author || !mentorFirstName) return [];
    return [
      {
        id,
        quote,
        author,
        mentorFirstName,
        mentorSchool: text(row.mentor_institution),
        topic: text(row.topic),
      },
    ];
  });
  return atLeast(MINIMUMS.reviews, reviews);
}

/** School names, one each. */
export async function readSchools(): Promise<readonly string[]> {
  const names = rows(await read('/mentor-schools?limit=20')).flatMap((row) => text(row.name) ?? []);
  return atLeast(MINIMUMS.schools, [...new Set(names)]);
}

/** The backend uses ISO's formal names. Said the way people say it. */
const EVERYDAY: Record<string, string> = { 'Korea, Republic of': 'South Korea' };

function toMentor(row: Row, photos: string | null): Mentor[] {
  const handle = text(row.slug);
  const first = text(row.first_name);
  if (!handle || !first || row.taking_bookings !== true) return [];
  const last = text(row.last_name);
  const country = text(row.primary_study_country);
  // The optimizer allows the bare address only. Each photo has its own, so nothing is lost.
  const avatar = text(row.avatar_url)?.split('?')[0];
  const focus = isRow(row.avatar_focus) ? row.avatar_focus : {};
  const x = number(focus.x);
  const y = number(focus.y);
  const offerings = Array.isArray(row.offerings) ? row.offerings.filter(isRow) : [];
  return [
    {
      handle,
      firstName: first,
      name: last ? `${first} ${last}` : first,
      initials: `${[...first][0]}${last ? [...last][0] : ''}`.toUpperCase(),
      // The image optimizer refuses any other address, which would show a broken picture.
      photo: avatar && photos && avatar.startsWith(photos) ? avatar : null,
      focus: x !== null && y !== null ? { x, y } : null,
      country: country && (EVERYDAY[country] ?? country),
      degree: text(row.degree),
      field: text(row.study_course),
      school: text(row.institution),
      areas: offerings.flatMap((one) => text(one.display_name) ?? []),
      award: text(row.top_award),
      rating: number(row.session_value) || null,
      reviews: number(row.review_count) ?? 0,
      sessions: number(row.completed_sessions) ?? 0,
      nextFree: row.next_available_state === 'refreshing' ? 'unknown' : text(row.next_available_at),
    },
  ];
}

/** The backend's most in one answer. The page count only stops a list that never ends. */
const PAGE_SIZE = 50;
const MOST_PAGES = 10;

/** Every listed mentor, so an active one is never missed for having joined long ago. */
async function mentorRows(): Promise<Row[]> {
  const found: Row[] = [];
  let next = '';
  for (let page = 0; page < MOST_PAGES; page += 1) {
    const body = await read(`/mentors?limit=${PAGE_SIZE}${next}`);
    found.push(...rows(body));
    const cursor = isRow(body) ? text(body.next_cursor) : null;
    if (!cursor) break;
    next = `&cursor=${encodeURIComponent(cursor)}`;
  }
  return found;
}

/**
 * Mentors who take bookings, the active ones first and in turn (`inTurn`). More than a page
 * shows, because many can have neither a photo nor an open hour.
 */
export async function readMentors(): Promise<readonly Mentor[]> {
  const photos = photoFolder();
  return inTurn((await mentorRows()).flatMap((row) => toMentor(row, photos)));
}

/** More than a card has room for. The rest is on the profile. */
const INTRO_MAX = 280;

/** On one line, and never cut inside a word. */
function opening(words: string | null): string | null {
  const line = words?.replace(/\s+/g, ' ');
  if (!line || line.length <= INTRO_MAX) return line ?? null;
  return `${line.slice(0, INTRO_MAX + 1).replace(/\s\S*$/, '')}…`;
}

/**
 * Only a mentor's own profile has their words, so ask for no more mentors than a page shows.
 * One profile that will not answer shows without them. When half will not, the backend is in
 * trouble, and the last good page is better than one without anybody's.
 */
export async function readStories(mentors: readonly Mentor[]): Promise<MentorStory[]> {
  const profiles = await Promise.allSettled(
    mentors.map(({ handle }) => read(`/mentors/${encodeURIComponent(handle)}`)),
  );
  const failures = profiles.filter((profile) => profile.status === 'rejected');
  if (failures.length > 0 && failures.length * 2 >= mentors.length) throw failures[0]!.reason;
  return mentors.map((mentor, i) => {
    const profile = profiles[i]!.status === 'fulfilled' ? profiles[i]!.value : null;
    return { ...mentor, intro: isRow(profile) ? opening(text(profile.about_me)) : null };
  });
}
