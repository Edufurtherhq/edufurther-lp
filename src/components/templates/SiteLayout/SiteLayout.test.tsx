import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SiteLayout } from './SiteLayout';

it('offers the skip link first, and it points at the content', async () => {
  render(<SiteLayout active="home">Hello</SiteLayout>);
  await userEvent.tab();
  const skip = screen.getByRole('link', { name: 'Skip to content' });
  expect(skip).toHaveFocus();
  expect(document.querySelector(skip.getAttribute('href')!)).toBe(screen.getByRole('main'));
});
