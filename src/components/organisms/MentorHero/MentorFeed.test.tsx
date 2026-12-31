import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import { Looping } from '@/components/atoms/Looping/Looping';
import { mockIntersection } from '@/test/intersection';
import { MentorFeed } from './MentorFeed';

beforeEach(() => {
  mockIntersection();
});
afterEach(() => vi.unstubAllGlobals());

const person = (name: string) => ({
  handle: name,
  name,
  initials: name.slice(0, 2),
  photo: null,
  study: null,
  sessions: 5,
  reviews: 3,
  rating: 5,
  review: { author: `Mentee of ${name}`, quote: `${name} helped.` },
});
const show = (...names: string[]) => {
  const { container } = render(
    <Looping label="Mentor activity">
      <MentorFeed people={names.map(person)} />
    </Looping>,
  );
  return container.querySelector('.rolls');
};
/** The name React listens for where the browser's own is missing, as in tests. */
const comeRound = (el: Element) =>
  fireEvent(el, createEvent('webkitAnimationIteration', el, { bubbles: true }));
const shown = () =>
  screen.getAllByText(/^(Ada|Ben)$/).map((el) => [el.textContent, !!el.closest('.shown')]);

it('goes on to the next mentor and their review each time it comes round', () => {
  const rolls = show('Ada', 'Ben')!;
  expect(rolls).toHaveClass('motion-loop');
  expect(shown()).toEqual([
    ['Ada', true],
    ['Ben', false],
  ]);
  expect(screen.getAllByText('“Ada helped.”').length).toBeGreaterThan(0);

  comeRound(rolls);
  expect(shown()).toEqual([
    ['Ada', false],
    ['Ben', true],
  ]);
  expect(screen.queryByText('“Ada helped.”')).toBeNull();
  expect(screen.getAllByText('“Ben helped.”').length).toBeGreaterThan(0);

  comeRound(rolls);
  expect(shown()).toEqual([
    ['Ada', true],
    ['Ben', false],
  ]);
});

it('does not take something else that repeats for its own turn', () => {
  show('Ada', 'Ben');
  comeRound(screen.getAllByText('Available')[0]!);
  expect(shown()).toEqual([
    ['Ada', true],
    ['Ben', false],
  ]);
});

it('stays on the only one there is', () => {
  expect(show('Ada')).toBeNull();
  expect(shown()).toEqual([['Ada', true]]);
});
