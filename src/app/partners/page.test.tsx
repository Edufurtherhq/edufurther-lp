import { render, screen, within } from '@testing-library/react';
import { EMAILS } from '@/content/emails';
import { WRITE_TO_US } from '@/content/partners';
import { PARTNERSHIP } from '@/content/requests';
import { support } from '@/lib/links';
import { main, mockBackend, mockBrowser, titles } from '@/test/page';
import PartnersPage from './page';

vi.mock('@/lib/backend');

beforeEach(mockBrowser);
afterEach(() => vi.unstubAllEnvs());

const show = async (answers: boolean) => {
  mockBackend(answers);
  render(await PartnersPage());
};

describe('Partners', () => {
  it.each([true, false])('says everything whether the backend answers or not: %s', async (up) => {
    await show(up);
    expect(
      main().getByRole('heading', {
        level: 1,
        name: 'Your next great applicant is already getting ready.',
      }),
    ).toBeInTheDocument();
    expect(titles()).toEqual([
      expect.stringMatching(/^Every year, talented students/),
      'Three ways to work together.',
      'From hello to live in four steps.',
      'Let’s talk about the students heading your way.',
    ]);
    expect(main().queryAllByText(/community members/)).toHaveLength(up ? 1 : 0);
  });

  it('leads every way to partner to the same place', async () => {
    await show(true);
    const nav = within(screen.getByRole('banner')).getByRole('link', { name: 'Partner with us' });
    const links = [nav, ...main().getAllByRole('link')].map((a) => a.getAttribute('href'));
    const [target] = new Set(links.filter((href) => !href!.startsWith('mailto:')));
    expect(links.filter((href) => href === target)).toHaveLength(7);
    const id = new URL(target!, 'http://x').hash.slice(1);
    expect(document.getElementById(id)).toHaveTextContent('Let’s talk about the students');
  });

  it('asks for an email until the form is on', async () => {
    await show(true);
    expect(main().queryByRole('button', { name: PARTNERSHIP.send })).toBeNull();
    expect(main().getByRole('link', { name: WRITE_TO_US.action })).toHaveAttribute(
      'href',
      support(EMAILS.partner),
    );
  });

  it('shows the form once it is on', async () => {
    vi.stubEnv('PARTNER_FORM_ENABLED', 'true');
    await show(true);
    expect(main().getByRole('button', { name: PARTNERSHIP.send })).toBeInTheDocument();
    expect(main().queryByRole('link', { name: WRITE_TO_US.action })).toBeNull();
  });
});
