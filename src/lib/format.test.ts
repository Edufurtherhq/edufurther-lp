import { figureText, statFigure, type SiteStats, type StatKey } from './format';

const none: SiteStats = {
  communityMembers: null,
  mentoringMinutes: null,
  sessionsHeld: null,
  menteesHelped: null,
  averageRating: null,
  ratingCount: null,
  originCountries: null,
  goalCountries: null,
  mentorCountries: null,
  mentorUniversities: null,
};
const shown = (key: StatKey, value: number, ratingCount = 50) => {
  const figure = statFigure({ ...none, [key]: value, ratingCount }, key);
  return figure && figureText(figure);
};

describe('statFigure', () => {
  it.each<[StatKey, number, string | null]>([
    ['communityMembers', 199, null],
    ['communityMembers', 200, '200+'],
    ['communityMembers', 999, '950+'],
    ['communityMembers', 1999, '1,000+'],
    ['communityMembers', 12_900, '12k+'],
    ['mentoringMinutes', 4999, null],
    ['mentoringMinutes', 9999, '9,500+'],
    ['mentoringMinutes', 19_999, '19k+'],
    ['sessionsHeld', 99, null],
    ['sessionsHeld', 499, '450+'],
    ['menteesHelped', 49, null],
    ['menteesHelped', 99, '90+'],
    ['menteesHelped', 149, '100+'],
    ['mentorCountries', 2, null],
    ['mentorCountries', 9, '9'],
    ['mentorCountries', 14, '10+'],
    ['mentorUniversities', 4, null],
    ['mentorUniversities', 44, '40+'],
    ['averageRating', 3.9, null],
    ['averageRating', 4.7, '4.7'],
  ])('%s of %d shows %s', (key, value, text) => {
    expect(shown(key, value)).toBe(text);
  });

  it('shows no rating until 20 people have given one', () => {
    expect(shown('averageRating', 5, 19)).toBeNull();
    expect(shown('averageRating', 5, 20)).toBe('5.0');
  });

  it('shows nothing it does not know', () => {
    expect(statFigure(none, 'sessionsHeld')).toBeNull();
    expect(statFigure(null, 'sessionsHeld')).toBeNull();
  });
});
