import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { askConsentAgain, resetConsentForTests } from '@/lib/analytics/consentStore';
import { resetEventsForTests } from '@/lib/analytics/events';
import { AnalyticsRoot } from './AnalyticsRoot';

const vendor = vi.hoisted(() => ({ send: vi.fn(), setGranted: vi.fn() }));
const nav = vi.hoisted(() => ({ path: '/mentees' }));
vi.mock('@/lib/vendor/analytics', () => ({ loadAnalytics: vi.fn(async () => vendor) }));
vi.mock('next/navigation', () => ({ usePathname: () => nav.path }));

beforeEach(() => vi.stubEnv('NEXT_PUBLIC_POSTHOG_KEY', 'phc_test'));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
  document.cookie = 'ef_consent=; Max-Age=0; Path=/';
  resetConsentForTests();
  resetEventsForTests();
  nav.path = '/mentees';
});

const banner = () => screen.queryByRole('region', { name: /analytics cookies/ });
const press = (name: string) => userEvent.click(screen.getByRole('button', { name }));
const show = async () => {
  const view = render(
    <>
      <AnalyticsRoot />
      <main id="main" tabIndex={-1} />
    </>,
  );
  await act(async () => {});
  return view;
};

it('does nothing at all without a key', async () => {
  vi.stubEnv('NEXT_PUBLIC_POSTHOG_KEY', '');
  await show();
  expect(banner()).toBeNull();
  expect(vendor.send).not.toHaveBeenCalled();
});

it('counts anonymously before an answer, and writes nothing', async () => {
  await show();
  expect(banner()).not.toBeNull();
  expect(vendor.setGranted).toHaveBeenLastCalledWith(false);
  expect(vendor.send.mock.calls.map(([event, props]) => [event, props])).toEqual([
    ['$pageview', {}],
    ['landing_viewed', { page: 'mentee' }],
  ]);
  expect(document.cookie).toBe('');
});

it.each([
  ['Allow analytics', '1', 'accept', true],
  ['Essential only', '0', 'decline', false],
  ['Close, essential only', '0', 'close', false],
])('%s is kept, and focus goes back to the page', async (name, bit, method, granted) => {
  await show();
  await press(name);
  expect(banner()).toBeNull();
  expect(document.cookie).toMatch(new RegExp(`^ef_consent=[\\d-]+\\.${bit}\\.\\d+\\.${method}$`));
  expect(vendor.setGranted).toHaveBeenLastCalledWith(granted);
  expect(screen.getByRole('main')).toHaveFocus();
});

it('respects a no given in the app, and lets it be changed', async () => {
  document.cookie = 'ef_consent=2026-11-22.0.1766800000000.settings; Path=/';
  await show();
  expect(banner()).toBeNull();
  act(askConsentAgain);
  expect(banner()).toHaveFocus();
  await press('Allow analytics');
  expect(vendor.setGranted).toHaveBeenLastCalledWith(true);
});

it('passes on a no even when it was not on here, for another tab may have said yes', async () => {
  await show();
  vendor.setGranted.mockClear();
  await press('Essential only');
  expect(vendor.setGranted).toHaveBeenCalledExactlyOnceWith(false);
});

it('picks up an answer given in the app or another tab', async () => {
  await show();
  await press('Allow analytics');
  document.cookie = 'ef_consent=2026-11-22.0.1766800000000.settings; Path=/';
  await act(async () => void window.dispatchEvent(new Event('focus')));
  expect(vendor.setGranted).toHaveBeenLastCalledWith(false);
  expect(banner()).toBeNull();
});

it('counts each page once', async () => {
  const view = await show();
  view.rerender(<AnalyticsRoot />);
  nav.path = '/no-such-page';
  view.rerender(<AnalyticsRoot />);
  expect(vendor.send.mock.calls.map(([event]) => event)).toEqual([
    '$pageview',
    'landing_viewed',
    '$pageview',
  ]);
});

it('explains itself in place', async () => {
  await show();
  await press('Learn more');
  expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
    'aria-expanded',
    'true',
  );
  expect(screen.getByText(/without cookies/)).toBeVisible();
});
