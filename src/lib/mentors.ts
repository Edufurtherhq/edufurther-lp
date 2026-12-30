import type { Mentor } from '@/lib/backend';

/** A mentor in a row of faces. */
export const toFaces = (mentors: readonly Mentor[]) =>
  mentors.map(({ handle, initials, photo }) => ({ id: handle, initials, src: photo }));

/** Words that name a kind of school, not one: "Open" says nothing on a pin. */
const GENERIC =
  /\b(open|national|state|college|city|international|technolog\w*|institute|school)\b/i;

/** What people call a school on a small pin: "Bristol" for "University of Bristol". */
export function shortSchool(school: string): string | null {
  const name = school.split(',')[0]!.trim();
  const short =
    /^(?:the )?universi(?:ty|ti) (?:of )?(.+)$/i.exec(name)?.[1] ??
    /^(?:the )?(.+) university$/i.exec(name)?.[1];
  return short && short.length <= 12 && !GENERIC.test(short) ? short : null;
}

/** Those the route map can pin, and only what it draws: it runs in the browser. */
export const toTravellers = (mentors: readonly Mentor[]) =>
  mentors.flatMap(({ handle, initials, photo, country, school }) =>
    photo && country
      ? [{ handle, initials, photo, country, label: (school && shortSchool(school)) || country }]
      : [],
  );
