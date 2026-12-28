import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { connect, resetEventsForTests } from '@/lib/analytics/events';
import { carryCampaign } from '@/lib/campaign';
import { SearchForm } from './SearchForm';

const EXPLORE = 'https://app.edufurther.org/explore';
const send = vi.fn();
const assign = vi.fn();
let stop: () => void;

beforeEach(() => {
  connect(send);
  // Arrived on Home from a newsletter, then moved to Mentees.
  const at = (pathname: string, search: string) =>
    vi.stubGlobal('location', { origin: 'https://edufurther.org', pathname, search, assign });
  at('/', '?utm_source=news&token=x');
  stop = carryCampaign();
  at('/mentees', '');
  render(
    <SearchForm
      label="School or topic"
      placeholder="Search"
      countryLabel="Country"
      anyCountry="Any country"
      cta="Find a mentor"
    />,
  );
});
afterEach(() => {
  stop();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
  resetEventsForTests();
});

const go = () => userEvent.click(screen.getByRole('button', { name: 'Find a mentor' }));

describe('SearchForm', () => {
  it('opens the app already searched, and counts it without the words', async () => {
    await userEvent.type(screen.getByRole('searchbox', { name: 'School or topic' }), ' law ');
    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Country' }), 'Ireland');
    await go();
    expect(assign).toHaveBeenCalledWith(`${EXPLORE}?q=law&country=IE&utm_source=news`);
    expect(send.mock.calls).toEqual([
      ['search_started', { page: 'mentee', has_query: true, country: 'IE' }],
    ]);
  });

  it('asks for everyone when nothing is chosen', async () => {
    await go();
    expect(assign).toHaveBeenCalledWith(`${EXPLORE}?utm_source=news`);
    expect(send).toHaveBeenCalledWith('search_started', {
      page: 'mentee',
      has_query: false,
      country: null,
    });
  });

  it('is a plain form to the app until scripts load', () => {
    const form = screen.getByRole('search');
    expect(form).toHaveAttribute('action', EXPLORE);
    expect(new FormData(form as HTMLFormElement).has('q')).toBe(true);
  });
});
