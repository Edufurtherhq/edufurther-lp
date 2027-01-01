import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { OUR_SCHOOLS } from '@/content/home';
import { FIT, MENTOR_QUOTES } from '@/content/mentors';
import { NOMINATE } from '@/content/requests';
import { readMentors } from '@/lib/backend';
import { signup } from '@/lib/links';
import { main, mockBackend, mockBrowser, titles } from '@/test/page';
import { mentors } from '@/test/people';
import MentorsPage from './page';

vi.mock('@/lib/backend');

beforeEach(mockBrowser);
afterEach(() => vi.unstubAllGlobals());

const show = async (answers: boolean) => {
  mockBackend(answers);
  render(await MentorsPage());
};

describe('Mentors', () => {
  it('shows every section when everything can be read', async () => {
    await show(true);
    expect(
      main().getByRole('heading', { level: 1, name: 'Be the person you wish you’d had.' }),
    ).toBeInTheDocument();
    expect(titles()).toEqual([
      'Every conversation moves someone forward.',
      'You’re already the person people message.',
      'Your story is the map',
      'Could you be a mentor?',
      'Good for them. Good for you.',
      'From “I could help” to your first call.',
      'Less admin. More meaningful mentoring.',
      'You’ll be in good company.',
      'Mentees remember who helped them.',
      'Before you apply',
      'Someone is applying to your program right now.',
    ]);
    expect(main().getByText(/^1,000\+ community members ·/)).toBeInTheDocument();
    expect(main().getAllByRole('heading', { level: 3, name: /^You’/ })).toHaveLength(FIT.length);
  });

  it('keeps what does not need the backend, and hides the rest', async () => {
    await show(false);
    expect(titles()).toEqual([
      'You’re already the person people message.',
      'Your story is the map',
      'Could you be a mentor?',
      'Good for them. Good for you.',
      'From “I could help” to your first call.',
      'Less admin. More meaningful mentoring.',
      'You’ll be in good company.',
      'Before you apply',
      'Someone is applying to your program right now.',
    ]);
    expect(main().getByText(MENTOR_QUOTES[0].name)).toBeInTheDocument();
    expect(main().queryByText(/sessions held/)).toBeNull();
    expect(main().queryByRole('button', { name: 'Next mentors' })).toBeNull();
  });

  it.each([true, false])('asks for a nomination only while that is on: %s', async (on) => {
    vi.stubEnv('NOMINATIONS_ENABLED', String(on));
    await show(true);
    const asks = main().queryAllByRole('button', { name: NOMINATE.action });
    expect(asks).toHaveLength(on ? 1 : 0);
    // The schools are part of the company, ahead of asking for one more.
    const under = main()
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
      .filter((words) => words === OUR_SCHOOLS || words === NOMINATE.title);
    expect(under).toEqual(on ? [OUR_SCHOOLS, NOMINATE.title] : [OUR_SCHOOLS]);
    vi.unstubAllEnvs();
  });

  it.each([
    ['their own, set here, when they are not listed', [], 'one.jpg'],
    [
      'the one on their profile when they are',
      [{ photo: 'https://files.example.com/two.jpg' }],
      'two.jpg',
    ],
    ['initials when they took it off their profile', [{ photo: null }], null],
  ])('shows someone quoted with %s', async (_, profiles, shown) => {
    const [who] = MENTOR_QUOTES;
    vi.stubEnv('PHOTO_STORAGE_URL', 'https://files.example.com');
    vi.stubEnv('QUOTE_PHOTOS', `${who.handle}=one.jpg@0.5,0.4`);
    mockBackend(true);
    vi.mocked(readMentors).mockResolvedValue([
      ...mentors,
      ...profiles.map((profile) => ({ ...mentors[0]!, handle: who.handle, ...profile })),
    ]);
    render(await MentorsPage());
    const face = main().getByText(who.name).closest('figure')!;
    if (shown) expect(decodeURIComponent(face.querySelector('img')!.src)).toContain(shown);
    else expect(face).toHaveTextContent(who.initials);
    vi.unstubAllEnvs();
  });

  it('sends everyone who applies to the same place', async () => {
    await show(true);
    const apply = main().getAllByRole('link', { name: /^Apply|good fit/ });
    expect(apply).toHaveLength(4);
    apply.forEach((link) => expect(link).toHaveAttribute('href', signup('mentor')));
  });

  it('draws the activity around a real mentor, with a review that is theirs', async () => {
    await show(true);
    const [busy] = mentors;
    const pause = main().getByRole('button', { name: 'Pause: Mentor activity' });
    expect(pause.closest('[data-motion]')).toHaveTextContent(busy!.name);
    expect(main().getAllByText('New review').length).toBeGreaterThan(0);
    expect(main().queryByText('New booking')).toBeNull();
  });

  it('stops what moves in the opening', async () => {
    await show(true);
    const pause = main().getByRole('button', { name: 'Pause: Mentor activity' });
    await userEvent.click(pause);
    expect(pause.closest('[data-motion]')).toHaveAttribute('data-still');
  });
});
