import { render, screen, within } from '@testing-library/react';
import { EMAILS } from '@/content/emails';
import { ROLES, support } from '@/lib/links';
import { PlaceholderPage } from './PlaceholderPage';

const next = {
  mentee: 'https://app.edufurther.org/explore',
  mentor: 'https://app.edufurther.org/signup?role=mentor',
  partner: support(EMAILS.partner),
};

it.each(ROLES)('gives a %s something to do until the page is ready', (page) => {
  render(<PlaceholderPage page={page} />);
  const main = within(screen.getByRole('main'));
  expect(main.getByRole('heading', { level: 1 })).toBeInTheDocument();
  expect(main.getByRole('link')).toHaveAttribute('href', next[page]);
});

it('is where every "Partner with us" button leads', () => {
  render(<PlaceholderPage page="partner" />);
  const nav = within(screen.getByRole('banner')).getByRole('link', { name: 'Partner with us' });
  const target = document.getElementById(
    new URL(nav.getAttribute('href')!, 'http://x').hash.slice(1),
  );
  expect(target).toBe(within(screen.getByRole('main')).getByRole('link'));
});
