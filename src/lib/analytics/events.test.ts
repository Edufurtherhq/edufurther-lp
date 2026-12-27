import { connect, resetEventsForTests, track } from './events';

afterEach(resetEventsForTests);

it('holds events until PostHog is ready, in order, and never without limit', () => {
  for (let i = 0; i < 60; i++) track('faq_opened', { page: 'mentee', index: i });
  const send = vi.fn();
  connect(send);
  expect(send).toHaveBeenCalledTimes(50);
  expect(send).toHaveBeenNthCalledWith(1, 'faq_opened', { page: 'mentee', index: 0 });

  track('landing_viewed', { page: 'home' });
  expect(send).toHaveBeenLastCalledWith('landing_viewed', { page: 'home' });
});
