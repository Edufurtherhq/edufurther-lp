import { readFileSync } from 'node:fs';
import { cleanup, render, screen, within } from '@testing-library/react';
import { OUR_SCHOOLS } from '@/content/home';
import { COMPARED, COMPARED_WITH } from '@/content/mentees';
import { readMentors, readSchools, readStories } from '@/lib/backend';
import { main, mockBackend, mockBrowser, titles } from '@/test/page';
import { mentors, schools } from '@/test/people';
import MenteesPage from './page';

vi.mock('@/lib/backend');

beforeEach(mockBrowser);
afterEach(() => vi.unstubAllGlobals());

const show = async (answers: boolean) => {
  mockBackend(answers);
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
    expect(screen.getByText(/^1,000\+ community members ·/)).toBeInTheDocument();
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
    const table = within(screen.getByRole('table', { name: /^EduFurther compared/ }));
    expect(table.getAllByRole('columnheader')).toHaveLength(4);
    expect(table.getAllByRole('rowheader').map((cell) => cell.textContent)).toEqual(
      COMPARED.map(({ when }) => expect.stringContaining(when)),
    );
  });

  it('has one picked to compare with, and a rule on phones for each that can be', async () => {
    await show(true);
    const choice = within(screen.getByRole('group', { name: 'Compare EduFurther with' }));
    expect(choice.getByRole('radio', { checked: true })).toHaveAttribute('value', 'google');
    const table = screen.getByRole('table', { name: /^EduFurther compared/ });
    const styles = readFileSync(
      'src/components/organisms/CompareTable/CompareTable.module.css',
      'utf8',
    );
    for (const { key } of COMPARED_WITH) {
      // Its name, then its answer in every row.
      expect(table.querySelectorAll(`[data-with="${key}"]`)).toHaveLength(1 + COMPARED.length);
      expect(styles).toContain(
        `:has([value='${key}']:checked) [data-with]:not([data-with='${key}'])`,
      );
    }
  });
});
