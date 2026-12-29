import { render, screen, within } from '@testing-library/react';
import { STORY } from '@/content/home';
import { mockIntersection } from '@/test/intersection';
import { StoryChapters } from './StoryChapters';

let view: ReturnType<typeof mockIntersection>;
beforeEach(() => {
  view = mockIntersection();
});
afterEach(() => vi.unstubAllGlobals());

const rail = () => within(screen.getByRole('navigation', { name: 'Story chapters' }));
const current = () =>
  rail()
    .getAllByRole('link')
    .filter((link) => link.hasAttribute('aria-current'))
    .map((link) => link.getAttribute('href'));

it('each link in the rail lands on a heading that can take focus', () => {
  render(<StoryChapters />);
  const links = rail().getAllByRole('link');
  expect(links).toHaveLength(STORY.length);
  links.forEach((link, i) => {
    const target = document.querySelector(link.getAttribute('href')!);
    expect(target).toHaveTextContent(STORY[i]!.title);
    expect(target).toHaveAttribute('tabindex', '-1');
    expect(link).toHaveAccessibleName(`0${i + 1} ${STORY[i]!.name}`);
  });
});

it('marks the chapter in the middle of the screen, and none outside the story', () => {
  render(<StoryChapters />);
  const articles = screen.getAllByRole('article');
  const cross = (i: number, seen: boolean) => view.cross(articles[i]!, seen);
  expect(current()).toEqual([]);
  cross(1, true);
  expect(current()).toEqual(['#noise']);
  // The next one can arrive before the last one leaves.
  cross(2, true);
  cross(1, false);
  expect(current()).toEqual(['#conversation']);
  // Turning back on the line between two: the one never left is current again.
  cross(3, true);
  cross(3, false);
  expect(current()).toEqual(['#conversation']);
  cross(2, false);
  expect(current()).toEqual([]);
});

it('keeps the made-up people out of what a screen reader hears', () => {
  render(<StoryChapters />);
  expect(screen.getByText('Amaka’s plan').closest('[aria-hidden="true"]')).not.toBeNull();
  expect(screen.queryByRole('img')).not.toBeInTheDocument();
});

it('ends on both ways in', () => {
  render(<StoryChapters />);
  expect(screen.getByRole('link', { name: 'Become a mentor' })).toHaveAttribute('href', '/mentors');
  expect(screen.getByRole('link', { name: 'Find a mentor' })).toHaveAttribute('href', '/mentees');
});
