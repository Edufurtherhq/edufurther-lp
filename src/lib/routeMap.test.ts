import { PLACES } from '@/content/places';
import { mentors } from '@/test/people';
import { GLOBE, globeStops, onBox, route, stops, WORLD } from './routeMap';

const [amaka, kofi, noor] = mentors;

describe('stops', () => {
  it('puts each mentor in their own country, and fills up with dots', () => {
    const found = stops([{ ...amaka!, country: 'Canada' }], 5);
    expect(found).toHaveLength(5);
    expect(found[0]!.who?.country).toBe('Canada');
    expect(onBox(found[0]!.at)).toEqual({ left: '29.17%', top: '26.28%' });
    expect(found.slice(1).every((s) => !s.who)).toBe(true);
  });

  it('never covers one photo with another', () => {
    // The United Kingdom and Germany are too close at this size.
    expect(stops([amaka!, kofi!], 5).filter((s) => s.who)).toHaveLength(1);
  });

  it('draws every route asked for, wherever four mentors are', () => {
    const everyone = Object.keys(PLACES).map((country) => ({ ...amaka!, country }));
    const short: string[] = [];
    const add = (chosen: typeof everyone, from: number) => {
      if (stops(chosen, 5).length < 5) short.push(chosen.map((who) => who.country).join(', '));
      if (chosen.length === 4) return;
      for (let i = from; i < everyone.length; i++) add([...chosen, everyone[i]!], i + 1);
    };
    add([], 0);
    expect(short).toEqual([]);
  });

  it('skips who has no photo, or a country not on the map', () => {
    const nowhere = { ...amaka!, country: 'Atlantis' };
    expect(stops([noor!, nowhere, { ...amaka!, country: null }], 9).some((s) => s.who)).toBe(false);
  });

  it('still draws every route with no mentors at all', () => {
    expect(stops([], 9)).toHaveLength(9);
  });
});

it('bends every route towards the top of the map', () => {
  for (const { at } of stops([], 9)) {
    const [, bend] = route(at).match(/Q[\d.-]+ ([\d.-]+)/)!;
    expect(Number(bend)).toBeLessThan((WORLD.origin.y + at.y) / 2);
  }
});

describe('globeStops', () => {
  const from = (country: string, school: string | null = country) => ({
    ...amaka!,
    handle: `${country}-${school}`,
    country,
    school,
  });
  const pins = (people: Parameters<typeof globeStops>[0]) =>
    globeStops(people).map(({ label }) => label);

  it('stands mentors from west to east, under their own schools', () => {
    expect(
      pins(['Malaysia', 'Ireland', 'Türkiye', 'United States', 'Germany'].map((c) => from(c))),
    ).toEqual(['United States', 'Ireland', 'Germany', 'Türkiye', 'Malaysia']);
  });

  it('keeps the south in its place too', () => {
    expect(
      pins(['Malaysia', 'South Africa', 'Brazil', 'United States', 'France'].map((c) => from(c))),
    ).toEqual(['United States', 'Brazil', 'France', 'South Africa', 'Malaysia']);
  });

  it('puts too few mentors where they studied, not all in the west', () => {
    expect(pins([from('Malaysia')])).toEqual([...Array(4).fill(undefined), 'Malaysia']);
    expect(pins([from('Ireland'), from('United States')])).toEqual([
      'United States',
      undefined,
      'Ireland',
      undefined,
      undefined,
    ]);
  });

  it('names a school once, and shows new countries before a second from one', () => {
    const states = ['Alder', 'Birch', 'Cedar', 'Dogwood', 'Elder'].map((school) =>
      from('United States', school),
    );
    const found = pins([...states, from('United States', 'Alder'), from('Ireland'), from('India')]);
    expect(found).toHaveLength(5);
    expect(found).toEqual(expect.arrayContaining(['Ireland', 'India', 'Alder', 'Birch', 'Cedar']));
  });

  it('draws every route with too few mentors, and leaves out those it cannot place', () => {
    const none = [from('Atlantis'), from('Ireland', null), { ...from('India'), photo: null }];
    expect(globeStops(none).filter((stop) => stop.who)).toEqual([]);
    expect(globeStops(none)).toHaveLength(5);
  });

  it('draws the route as it is in the design', () => {
    expect(route({ x: 120, y: 120 }, GLOBE)).toBe('M278.3 421.1 Q265.4 235.7 120.0 120.0');
  });
});
