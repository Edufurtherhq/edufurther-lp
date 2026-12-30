import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { mockIntersection } from '@/test/intersection';
import { StepDemo } from './StepDemo';

beforeEach(() => {
  mockIntersection();
});
afterEach(() => vi.unstubAllGlobals());

const steps = ['One', 'Two', 'Three'].map((title) => ({
  icon: 'search' as const,
  title,
  body: `All about ${title}`,
  screen: <p>Screen {title}</p>,
}));
const show = () =>
  render(<StepDemo title="In three steps" address="app.example.org" steps={steps} />);
const current = () => screen.getByRole('button', { current: 'step' }).textContent;
const drawn = () => screen.getAllByText(/^Screen/).filter((el) => !el.closest('[hidden]'));

it('starts on the first step, and says every step whether it is open or not', () => {
  show();
  expect(current()).toBe('One');
  expect(screen.getAllByRole('listitem')).toHaveLength(3);
  expect(screen.getByText('All about Three')).toBeInTheDocument();
  expect(drawn().map((el) => el.textContent)).toEqual(['Screen One']);
});

it('shows the step that is chosen, with its screen', async () => {
  show();
  await userEvent.click(screen.getByRole('button', { name: 'Three' }));
  expect(current()).toBe('Three');
  expect(drawn().map((el) => el.textContent)).toEqual(['Screen Three']);
});

it('moves on when a step has had its time, and from the last back to the first', () => {
  const { container } = show();
  const seen = steps.map(() => {
    const bar = container.querySelector('.motion-fill')!;
    // jsdom has no AnimationEvent, so React listens for the old name there.
    fireEvent(bar, createEvent('webkitAnimationEnd', bar, { bubbles: true }));
    return current();
  });
  expect(seen).toEqual(['Two', 'Three', 'One']);
});

it('shows a step chosen while stopped as it ends, and plays it once started again', async () => {
  show();
  await userEvent.click(screen.getByRole('button', { name: 'Pause: How it works' }));
  await userEvent.click(screen.getByRole('button', { name: 'Two' }));
  const drawnNow = drawn()[0]!.parentElement!;
  expect(drawnNow).toHaveClass('rest');
  await userEvent.click(screen.getByRole('button', { name: 'Play: How it works' }));
  expect(drawnNow).not.toHaveClass('rest');
});

it('waits for React before it starts to move on', () => {
  const html = renderToString(
    <StepDemo title="In three steps" address="app.example.org" steps={steps} />,
  );
  expect(html).not.toContain('motion-fill');
});

it('can be stopped', async () => {
  const { container } = show();
  await userEvent.click(screen.getByRole('button', { name: 'Pause: How it works' }));
  expect(container.querySelector('[data-still]')).not.toBeNull();
});
