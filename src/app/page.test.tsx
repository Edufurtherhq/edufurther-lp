import { render, screen } from '@testing-library/react';
import { explore } from '@/lib/links';
import { main, mockBackend, mockBrowser, titles } from '@/test/page';
import HomePage from './page';

vi.mock('@/lib/backend');

beforeEach(mockBrowser);
afterEach(() => vi.unstubAllGlobals());

const always = [
  'Every journey abroad is a story. Here’s how ours usually goes.',
  'Wherever you are in the story, there’s a place for you.',
  'Not ready to book? Start here.',
  'The questions people ask first',
  'Your story starts with one conversation.',
];

describe('Home', () => {
  it('shows every section when everything can be read', async () => {
    mockBackend(true);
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
    mockBackend(false);
    render(await HomePage());
    expect(titles()).toEqual(always);
    expect(screen.queryByText(/Mentors across/)).not.toBeInTheDocument();
  });
});
