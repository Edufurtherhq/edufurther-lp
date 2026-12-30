import { fireEvent, render, screen } from '@testing-library/react';
import { connect, resetEventsForTests } from '@/lib/analytics/events';
import { rememberRole } from '@/lib/rememberedRole';
import { RolePills } from './RolePills';

afterEach(() => {
  resetEventsForTests();
  rememberRole(null);
  window.history.replaceState(null, '', '/');
});

const switchedFrom = (path: string) => {
  const send = vi.fn();
  connect(send);
  window.history.replaceState(null, '', path);
  render(<RolePills label="Choose your page" active="home" />);
  const pill = screen.getByRole('link', { name: 'Mentor' });
  pill.addEventListener('click', (e) => e.preventDefault());
  fireEvent.click(pill);
  return send.mock.calls.map(([event, props]) => [event, props]);
};

it('counts a switch from one of the four pages', () => {
  expect(switchedFrom('/')).toEqual([['audience_switched', { from: 'home', to: 'mentor' }]]);
});

it('counts none from a legal page, which only borrows the nav of Home', () => {
  expect(switchedFrom('/terms')).toEqual([]);
});
