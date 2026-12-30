import { render, screen, within } from '@testing-library/react';
import { readMentors, readReviews, readSchools, readStats, readStories } from '@/lib/backend';
import { explore } from '@/lib/links';
import { mockIntersection, mockReducedMotion, mockResize } from '@/test/intersection';
import { mentors, reviews, schools, siteStats, stories } from '@/test/people';
import HomePage from './page';

vi.mock('@/lib/backend');

beforeEach(() => {
  mockIntersection();
  mockReducedMotion(false);
  mockResize();
});
afterEach(() => vi.unstubAllGlobals());

const main = () => within(screen.getByRole('main'));
const titles = () =>
  main()
    .getAllByRole('heading', { level: 2 })
    .map((h) => h.textContent);
const always = [
  'Every journey abroad is a story. Here’s how ours usually goes.',
  'Wherever you are in the story, there’s a place for you.',
  'Not ready to book? Start here.',
  'The questions people ask first',
  'Your story starts with one conversation.',
];

describe('Home', () => {
  it('shows every section when everything can be read', async () => {
    vi.mocked(readStats).mockResolvedValue(siteStats);
    vi.mocked(readMentors).mockResolvedValue(mentors);
    vi.mocked(readStories).mockResolvedValue([...stories]);
    vi.mocked(readSchools).mockResolvedValue(schools);
    vi.mocked(readReviews).mockResolvedValue(reviews);
    render(await HomePage());
    expect(titles()).toEqual([
      always[0],
      always[1],
      'A growing community with big conversations.',
      'Different journeys. Shared experiences.',
      'Our mentors study and work at',
      'What they said after the call.',
      always[2],
      always[3],
      always[4],
    ]);
    // By text: finding by role reads the whole page each time, which is slow on one this long.
    for (const words of ['Meet our mentors', 'See all mentors'])
      expect(screen.getByText(words).closest('a')).toHaveAttribute('href', explore());
    expect(screen.getByText('Mentors across 10+ countries')).toBeInTheDocument();
  });

  it('hides what could not be read, title and all', async () => {
    vi.mocked(readStats).mockResolvedValue(null);
    vi.mocked(readMentors).mockResolvedValue([]);
    vi.mocked(readStories).mockResolvedValue([]);
    vi.mocked(readSchools).mockResolvedValue([]);
    vi.mocked(readReviews).mockResolvedValue([]);
    render(await HomePage());
    expect(titles()).toEqual(always);
    expect(screen.queryByText(/Mentors across/)).not.toBeInTheDocument();
  });
});
