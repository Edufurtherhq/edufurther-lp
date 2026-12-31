import { render, screen, within } from '@testing-library/react';
import { EMAILS } from '@/content/emails';
import { support } from '@/lib/links';
import { PlaceholderPage } from './PlaceholderPage';

it('gives a partner something to do until the page is ready', () => {
  render(<PlaceholderPage />);
  const main = within(screen.getByRole('main'));
  expect(main.getByRole('heading', { level: 1 })).toBeInTheDocument();
  expect(main.getByRole('link')).toHaveAttribute('href', support(EMAILS.partner));
});

it('is where every "Partner with us" button leads', () => {
  render(<PlaceholderPage />);
  const nav = within(screen.getByRole('banner')).getByRole('link', { name: 'Partner with us' });
  const target = document.getElementById(
    new URL(nav.getAttribute('href')!, 'http://x').hash.slice(1),
  );
  expect(target).toBe(within(screen.getByRole('main')).getByRole('link'));
});
