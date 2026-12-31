import { cleanup, render, screen, within } from '@testing-library/react';
import { OUR_SCHOOLS } from '@/content/home';
import { COMPARED } from '@/content/mentees';
import { readMentors, readReviews, readSchools, readStats, readStories } from '@/lib/backend';
import { mockDialog } from '@/test/dialog';
import { mockIntersection, mockReducedMotion, mockResize } from '@/test/intersection';
import { mentors, reviews, schools, siteStats, stories } from '@/test/people';
import MenteesPage from './page';

vi.mock('@/lib/backend');

beforeEach(() => {
  mockDialog();
  mockIntersection();
  mockReducedMotion(false);
  mockResize();
});
afterEach(() => vi.unstubAllGlobals());

const main = () => within(screen.getByRole('main'));
const titles = () =>
  main()
    .getAllByRole('heading', { level: 2 })
    .map((h) => h.textContent);
const show = async (all: boolean) => {
  vi.mocked(readStats).mockResolvedValue(all ? siteStats : null);
  vi.mocked(readMentors).mockResolvedValue(all ? mentors : []);
  vi.mocked(readStories).mockResolvedValue(all ? [...stories] : []);
  vi.mocked(readSchools).mockResolvedValue(all ? [...schools] : []);
  vi.mocked(readReviews).mockResolvedValue(all ? reviews : []);
  render(await MenteesPage());
};

describe('Mentees', () => {
  it('shows every section when everything can be read', async () => {
    await show(true);
    expect(
      main().getByRole('heading', { level: 1, name: 'Talk to someone who already got in.' }),
    ).toBeInTheDocument();
    expect(titles().slice(1)).toEqual([
      'A growing community with big conversations.',
      'Ambition is easy. Knowing what to do next? That’s the hard part.',
      'That’s exactly why we built EduFurther',
      'Bring anything. Leave with a plan.',
      'Mentors you can book now',
      'And they’ve been where you want to go',
      'From hello to a plan in four steps.',
      'What they said after the call.',
      'Information is everywhere. The right guidance isn’t.',
      'Not ready to book? Start here.',
      'Answers to questions we get asked the most',
      'You don’t have to figure it all out alone.',
    ]);
    expect(screen.getByText(/^450\+ sessions held/)).toBeInTheDocument();
  });

  it('offers to book now only the mentors with a free time', async () => {
    vi.mocked(readMentors).mockResolvedValue([{ ...mentors[1]!, nextFree: null }, mentors[0]!]);
    vi.mocked(readSchools).mockResolvedValue([]);
    render(await MenteesPage());
    const [asked] = vi.mocked(readStories).mock.lastCall!;
    expect(asked.map(({ handle }) => handle)).toEqual([mentors[0]!.handle]);
  });

  it('hides what could not be read, title and all', async () => {
    await show(false);
    expect(titles()).not.toContain('Mentors you can book now');
    expect(titles()).not.toContain('A growing community with big conversations.');
    expect(titles()).not.toContain('What they said after the call.');
    expect(titles()).not.toContain('And they’ve been where you want to go');
    expect(screen.queryByText(/sessions held/)).not.toBeInTheDocument();
  });

  it('opens with a question, unless that is turned off', async () => {
    await show(true);
    expect(screen.getByText('school abroad?')).toBeInTheDocument();
    cleanup();
    vi.stubEnv('MENTEES_INTRO_ENABLED', 'false');
    await show(true);
    expect(screen.queryByText('school abroad?')).toBeNull();
    vi.unstubAllEnvs();
  });

  it('lets the schools stand on their own when nobody can be booked now', async () => {
    vi.mocked(readStories).mockResolvedValue([]);
    vi.mocked(readMentors).mockResolvedValue([]);
    vi.mocked(readSchools).mockResolvedValue([...schools]);
    render(await MenteesPage());
    expect(titles()).toContain(OUR_SCHOOLS);
    expect(titles()).not.toContain('And they’ve been where you want to go');
  });

  it('compares in a real table, each row named by its moment', async () => {
    await show(true);
    const table = within(screen.getByRole('table', { name: /Google, WhatsApp/ }));
    expect(table.getAllByRole('columnheader')).toHaveLength(4);
    expect(table.getAllByRole('rowheader').map((cell) => cell.textContent)).toEqual(
      COMPARED.map(({ when }) => expect.stringContaining(when)),
    );
  });
});
