import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { mockIntersection } from '@/test/intersection';
import { Looping } from './Looping';

afterEach(() => vi.unstubAllGlobals());

it('stops with its button, and starts again', async () => {
  render(<Looping label="Map">moving</Looping>);
  const box = screen.getByText('moving');
  expect(box).not.toHaveAttribute('data-still');
  await userEvent.click(screen.getByRole('button', { name: 'Pause: Map' }));
  expect(box).toHaveAttribute('data-still');
  await userEvent.click(screen.getByRole('button', { name: 'Play: Map' }));
  expect(box).not.toHaveAttribute('data-still');
});

it('stops off screen', () => {
  const view = mockIntersection();
  render(<Looping label="Map">moving</Looping>);
  const box = screen.getByText('moving');
  view.cross(box, false);
  expect(box).toHaveAttribute('data-still');
  view.cross(box, true);
  expect(box).not.toHaveAttribute('data-still');
});
