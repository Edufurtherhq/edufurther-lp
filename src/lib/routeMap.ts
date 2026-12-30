import type { Mentor } from '@/lib/backend';
import { DESTINATIONS, LAGOS, PLACES } from '@/content/places';

/** The flat map, public/map/world.svg: the whole world, 1200 across, cropped top and bottom. */
const MAP = { width: 1200, height: 520, top: 40 } as const;

export type Point = { x: number; y: number };
const PER_DEGREE = MAP.width / 360;
const EQUATOR = 330;
const point = ([lon, lat]: readonly [number, number]): Point => ({
  x: (lon + 180) * PER_DEGREE,
  y: EQUATOR - lat * PER_DEGREE,
});

export type Drawing = {
  width: number;
  height: number;
  top: number;
  /** Lagos, where every route starts. */
  origin: Point;
  /** How far a route curves, as a share of its length. */
  bend: number;
};
export const WORLD: Drawing = { ...MAP, origin: point(LAGOS), bend: 0.3 };
/** The round one, public/map/globe.svg, turned to show Africa and Europe. */
export const GLOBE: Drawing = {
  width: 640,
  height: 640,
  top: 0,
  origin: { x: 278.3, y: 421.1 },
  bend: 0.22,
};

/** Someone to put on the map, by the country they studied in. */
export type Traveller = Pick<Mentor, 'handle' | 'initials' | 'photo' | 'country'>;
/** The end of a route: a mentor and what their pin says, or a plain dot. */
export type Stop = { at: Point; who?: Traveller; label?: string };

/** Closer than this, two photos would cover each other. */
const APART = 110;
const near = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y) < APART;

/**
 * Where the routes go: first the mentors with a photo, one to a part of the map, each
 * in their own country, then plain dots until there are enough.
 */
export function stops(people: readonly Traveller[], count: number): Stop[] {
  const found: Stop[] = [];
  const clear = (at: Point, taken: Point[]) => !taken.some((other) => near(at, other));
  for (const who of people) {
    const place = who.photo && who.country ? PLACES[who.country] : undefined;
    if (!place || found.length === count) continue;
    const at = point(place);
    if (clear(at, [WORLD.origin, ...found.map((s) => s.at)]))
      found.push({ at, who, label: who.country! });
  }
  const pinned = found.map((s) => s.at);
  const dots = DESTINATIONS.map(point).filter((at) => clear(at, pinned));
  return [...found, ...dots.map((at) => ({ at }))].slice(0, count);
}

/** Where the globe has room for a pin, from the west round to the east. */
const GLOBE_PINS: readonly Point[] = [
  { x: 60, y: 300 },
  { x: 120, y: 120 },
  { x: 330, y: 86 },
  { x: 500, y: 170 },
  { x: 600, y: 430 },
];
/** Which way someone went from Lagos: north is 0, and west comes before it. */
const heading = (country: string) => {
  const [lon, lat] = PLACES[country]!;
  return Math.atan2(lon - LAGOS[0], lat - LAGOS[1]);
};

/**
 * The same for the globe, whose pins say the school. No two share one, and those from
 * different countries come first. They stand in the order they lie from west to east, so
 * nobody is on the wrong side of anybody.
 */
export function globeStops(people: readonly (Traveller & Pick<Mentor, 'school'>)[]): Stop[] {
  const schools = new Set<string>();
  const known = people.filter(({ photo, country, school }) => {
    if (!photo || !country || !PLACES[country] || !school || schools.has(school)) return false;
    schools.add(school);
    return true;
  });
  const isFirst = (who: Traveller, i: number) =>
    known.findIndex(({ country }) => country === who.country) === i;
  const chosen = [...known.filter(isFirst), ...known.filter((who, i) => !isFirst(who, i))]
    .slice(0, GLOBE_PINS.length)
    .toSorted((a, b) => heading(a.country!) - heading(b.country!));
  return GLOBE_PINS.map((at, i) => {
    const who = chosen[i];
    return who ? { at, who, label: who.school! } : { at };
  });
}

/** A curve from Lagos that bends towards the top of the map. */
export function route({ x, y }: Point, { origin, bend }: Drawing = WORLD): string {
  const dx = x - origin.x;
  const dy = y - origin.y;
  const side = dx > 0 ? bend : -bend;
  const turn = { x: origin.x + dx / 2 + dy * side, y: origin.y + dy / 2 - dx * side };
  const at = (p: Point) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  return `M${at(origin)} Q${at(turn)} ${at({ x, y })}`;
}

/** The same point over the drawing, as percentages of its box. */
export const onBox = ({ x, y }: Point, { width, height, top }: Drawing = WORLD) => ({
  left: `${((x / width) * 100).toFixed(2)}%`,
  top: `${(((y - top) / height) * 100).toFixed(2)}%`,
});
