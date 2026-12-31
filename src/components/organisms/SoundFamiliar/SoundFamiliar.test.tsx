import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { mockIntersection } from '@/test/intersection';
import { SoundFamiliar } from './SoundFamiliar';

beforeEach(() => {
  mockIntersection();
});
afterEach(() => vi.unstubAllGlobals());

it('is a picture to a screen reader, and can be stopped', async () => {
  render(<SoundFamiliar />);
  expect(screen.getByText('Adaeze').closest('[aria-hidden="true"]')).not.toBeNull();
  const pause = screen.getByRole('button', { name: 'Pause: Messages' });
  await userEvent.click(pause);
  expect(pause.closest('[data-motion]')).toHaveAttribute('data-still');
});
