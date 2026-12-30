import type { Mentor } from '@/lib/backend';
import { DESTINATIONS, LAGOS, PLACES } from '@/content/places';

/** The map file, public/map/world.svg: the whole world, 1200 across, cropped top and bottom. */
export const MAP = { width: 1200, height: 520, top: 40 } as const;

export type Point = { x: number; y: number };
const PER_DEGREE = MAP.width / 360;
const EQUATOR = 330;
const point = ([lon, lat]: readonly [number, number]): Point => ({
  x: (lon + 180) * PER_DEGREE,
  y: EQUATOR - lat * PER_DEGREE,
});

export const ORIGIN = point(LAGOS);

/** Someone to put on the map, by the country they studied in. */
export type Traveller = Pick<Mentor, 'handle' | 'initials' | 'photo' | 'country'> & {
  /** Under their photo. Their country, without one. */
  label?: string | null;
};
export type Stop = { at: Point; who?: Traveller };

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
    if (clear(at, [ORIGIN, ...found.map((s) => s.at)])) found.push({ at, who });
  }
  const pinned = found.map((s) => s.at);
  const dots = DESTINATIONS.map(point).filter((at) => clear(at, pinned));
  return [...found, ...dots.map((at) => ({ at }))].slice(0, count);
}

/** A curve from Lagos that bends towards the top of the map. */
export function route({ x, y }: Point): string {
  const dx = x - ORIGIN.x;
  const dy = y - ORIGIN.y;
  const side = dx > 0 ? 1 : -1;
  const bend = { x: ORIGIN.x + dx / 2 + 0.3 * dy * side, y: ORIGIN.y + dy / 2 - 0.3 * dx * side };
  const at = (p: Point) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  return `M${at(ORIGIN)} Q${at(bend)} ${at({ x, y })}`;
}

/** The same point over the drawing, as percentages of its box. */
export const onBox = ({ x, y }: Point) => ({
  left: `${((x / MAP.width) * 100).toFixed(2)}%`,
  top: `${(((y - MAP.top) / MAP.height) * 100).toFixed(2)}%`,
});
