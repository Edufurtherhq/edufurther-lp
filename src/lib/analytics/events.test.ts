import { connect, resetEventsForTests, track } from './events';

afterEach(resetEventsForTests);

it('holds events until PostHog is ready, in order, and never without limit', () => {
  window.history.replaceState(null, '', '/mentees');
  for (let i = 0; i < 60; i++) track('faq_opened', { page: 'mentee', index: i });
  window.history.replaceState(null, '', '/partners');
  const send = vi.fn();
  connect(send);
  expect(send).toHaveBeenCalledTimes(50);
  expect(send).toHaveBeenNthCalledWith(
    1,
    'faq_opened',
    { page: 'mentee', index: 0 },
    {
      page: { $current_url: `${window.location.origin}/mentees`, $pathname: '/mentees' },
      at: expect.any(Date),
    },
  );

  track('landing_viewed', { page: 'home' });
  expect(send).toHaveBeenLastCalledWith('landing_viewed', { page: 'home' });
});
