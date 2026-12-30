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
/** How round it is, in its middle. */
export const GLOBE_RADIUS = 280;

/** Someone to put on the map, by the country they studied in. */
export type Traveller = Pick<Mentor, 'handle' | 'initials' | 'photo' | 'country'>;
/** The end of a route: a mentor and what their pin says, or a plain dot. */
export type Stop = { at: Point; who?: Traveller; label?: string };

/** Where to pin someone: nowhere without a photo, or from a country not on the map. */
const placeOf = ({ photo, country }: Traveller) => (photo && country ? PLACES[country] : undefined);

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
    const place = placeOf(who);
    if (!place || found.length === count) continue;
    const at = point(place);
    if (clear(at, [WORLD.origin, ...found.map((s) => s.at)]))
      found.push({ at, who, label: who.country! });
  }
  const pinned = found.map((s) => s.at);
  const dots = DESTINATIONS.map(point).filter((at) => clear(at, pinned));
  return [...found, ...dots.map((at) => ({ at }))].slice(0, count);
}

/** Where the globe has room for a pin, from the west round to the east, and how far east that is. */
const GLOBE_PINS = [
  { at: { x: 60, y: 300 }, lon: -85 },
  { at: { x: 120, y: 120 }, lon: -50 },
  { at: { x: 330, y: 86 }, lon: 0 },
  { at: { x: 500, y: 170 }, lon: 45 },
  { at: { x: 600, y: 430 }, lon: 100 },
] as const;

/**
 * A pin each for people given from west to east: in that order, and as near as can be to
 * where they studied.
 */
function seats([lon, ...rest]: readonly number[], from = 0): { off: number; pins: number[] } {
  if (lon === undefined) return { off: 0, pins: [] };
  return GLOBE_PINS.slice(from, GLOBE_PINS.length - rest.length)
    .map((pin, i) => {
      const next = seats(rest, from + i + 1);
      return { off: Math.abs(pin.lon - lon) + next.off, pins: [from + i, ...next.pins] };
    })
    .reduce((best, one) => (one.off < best.off ? one : best));
}

/**
 * The same for the globe, whose pins say the school. No two share one, and those from
 * different countries come first. They stand from west to east as their countries do, so
 * nobody is on the wrong side of anybody.
 */
export function globeStops(people: readonly (Traveller & Pick<Mentor, 'school'>)[]): Stop[] {
  const schools = new Set<string>();
  const known = people.flatMap((who) => {
    const place = placeOf(who);
    if (!place || !who.school || schools.has(who.school)) return [];
    schools.add(who.school);
    return [{ who, label: who.school, lon: place[0] }];
  });
  const isFirst = ({ who }: (typeof known)[number], i: number) =>
    known.findIndex((other) => other.who.country === who.country) === i;
  const chosen = [...known.filter(isFirst), ...known.filter((one, i) => !isFirst(one, i))]
    .slice(0, GLOBE_PINS.length)
    .toSorted((a, b) => a.lon - b.lon);
  const { pins } = seats(chosen.map(({ lon }) => lon));
  return GLOBE_PINS.map(({ at }, pin) => {
    const one = chosen[pins.indexOf(pin)];
    return one ? { at, who: one.who, label: one.label } : { at };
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
