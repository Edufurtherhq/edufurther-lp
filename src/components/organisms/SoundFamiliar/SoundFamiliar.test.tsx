import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CHATS } from '@/content/mentors';
import { mockIntersection } from '@/test/intersection';
import { SoundFamiliar } from './SoundFamiliar';

beforeEach(() => {
  mockIntersection();
});
afterEach(() => vi.unstubAllGlobals());

it('counts what is unread from whoever has written', () => {
  const { container } = render(<SoundFamiliar />);
  const badges = CHATS.map(({ unread }) => unread);
  expect(badges.reduce<number>((a, b) => a + b, 0)).toBe(31);
  const total = container.querySelector<HTMLElement>('[style*="--unread"]')!;
  expect(total.style.getPropertyValue('--unread')).toContain('clamp(0, var(--told) - 5, 1) * 8');
});

it('is a picture to a screen reader, and can be stopped', async () => {
  render(<SoundFamiliar />);
  expect(screen.getByText('Adaeze').closest('[aria-hidden="true"]')).not.toBeNull();
  const pause = screen.getByRole('button', { name: 'Pause: Messages' });
  await userEvent.click(pause);
  expect(pause.closest('[data-motion]')).toHaveAttribute('data-still');
});
