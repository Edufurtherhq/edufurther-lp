/** Every number this site shows is worded here. */
export function formatNumber(value: number, decimals: 0 | 1 = 0): string {
  return value.toLocaleString('en-GB', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** "01", for a chapter or a tool. */
export const twoDigits = (n: number) => String(n).padStart(2, '0');

/** "session" for one, "sessions" for any other number. */
export const plural = (n: number, one: string) => (n === 1 ? one : `${one}s`);

/** A number ready to show: "19k+" is 19 with "k+" after it. */
export type Figure = { value: number; decimals: 0 | 1; suffix: string };
export const figureText = ({ value, decimals, suffix }: Figure): string =>
  `${formatNumber(value, decimals)}${suffix}`;

/** "450+ sessions held". Null: not known, or too small to show. */
export function statText(
  stats: SiteStats | null,
  { key, label }: { key: StatKey; label: string },
): string | null {
  const figure = statFigure(stats, key);
  return figure && `${figureText(figure)} ${label}`;
}

export type StatKey =
  | 'communityMembers'
  | 'mentoringMinutes'
  | 'sessionsHeld'
  | 'menteesHelped'
  | 'averageRating'
  | 'originCountries'
  | 'goalCountries'
  | 'mentorCountries'
  | 'mentorUniversities';

/** Exact, as the backend counts them. Null: not known. */
export type SiteStats = Record<StatKey, number | null> & { ratingCount: number | null };

type Rule = {
  /** Below this the number is not shown at all: a small one argues against us. */
  min: number;
  /** Rounded down to a multiple of this, with a "+". 1 keeps it exact, without one. */
  step: (exact: number) => number;
};
/** From here every number is in thousands, "19k+", so it still fits its tile. */
const THOUSANDS_FROM = 10_000;

const countries: Rule = { min: 3, step: (n) => (n < 10 ? 1 : 5) };

/** The one place the rounding and the minimums live. A first pass: the data decides (PRD 33). */
const STAT_RULES: Record<Exclude<StatKey, 'averageRating'>, Rule> = {
  communityMembers: { min: 200, step: (n) => (n < 1000 ? 50 : 1000) },
  mentoringMinutes: { min: 5000, step: () => 500 },
  sessionsHeld: { min: 100, step: () => 50 },
  menteesHelped: { min: 50, step: (n) => (n < 100 ? 10 : 50) },
  originCountries: countries,
  goalCountries: countries,
  mentorCountries: countries,
  mentorUniversities: { min: 5, step: () => 5 },
};
const RATING = { min: 4, minCount: 20 };

/** The number to show, or null when it is unknown or under its minimum. */
export function statFigure(stats: SiteStats | null, key: StatKey): Figure | null {
  const exact = stats?.[key];
  if (exact == null) return null;
  if (key === 'averageRating') {
    if (exact < RATING.min || (stats?.ratingCount ?? 0) < RATING.minCount) return null;
    return { value: exact, decimals: 1, suffix: '' };
  }
  const { min, step } = STAT_RULES[key];
  if (exact < min) return null;
  if (exact >= THOUSANDS_FROM)
    return { value: Math.floor(exact / 1000), decimals: 0, suffix: 'k+' };
  const by = step(exact);
  return { value: Math.floor(exact / by) * by, decimals: 0, suffix: by > 1 ? '+' : '' };
}

/** The fewest that make a section worth showing. */
export const MINIMUMS = { tiles: 2, schools: 4, reviews: 6 } as const;

/** The list, or nothing when it is too short: its section hides. */
export const atLeast = <T>(min: number, list: readonly T[]): readonly T[] =>
  list.length >= min ? list : [];
