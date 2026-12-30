import { PLACES } from '@/content/places';
import { mentors } from '@/test/people';
import { onBox, ORIGIN, route, stops } from './routeMap';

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
    expect(Number(bend)).toBeLessThan((ORIGIN.y + at.y) / 2);
  }
});
