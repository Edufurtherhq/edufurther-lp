import { render, screen } from '@testing-library/react';
import { PAGES } from '@/content/pages';
import { Footer } from './Footer';

const soon = { mentee: PAGES.mentee.soon, mentor: PAGES.mentor.soon };
afterEach(() => {
  PAGES.mentee.soon = soon.mentee;
  PAGES.mentor.soon = soon.mentor;
});

describe('Footer', () => {
  it('has no dead link: a tool with no address is text', () => {
    render(<Footer active="home" />);
    for (const link of screen.getAllByRole('link')) {
      expect(link.getAttribute('href')).toMatch(/^(\/|https:|mailto:)/);
    }
    expect(screen.queryByRole('link', { name: /Scholarship Finder/ })).toBeNull();
    expect(screen.getAllByText('Coming soon')).toHaveLength(3);
  });

  it('has no FAQ link while the page with the answers is still to come', () => {
    render(<Footer active="home" />);
    expect(screen.queryByRole('link', { name: 'FAQ' })).toBeNull();
  });

  it('opens the FAQ of the page you are on', () => {
    PAGES.mentee.soon = false;
    PAGES.mentor.soon = false;
    const { rerender } = render(<Footer active="mentor" />);
    expect(screen.getByRole('link', { name: 'FAQ' })).toHaveAttribute('href', '#faq');
    rerender(<Footer active="partner" />);
    expect(screen.getByRole('link', { name: 'FAQ' })).toHaveAttribute('href', '/mentees#faq');
  });

  it.each([
    ['Log in', 'https://app.edufurther.org/login'],
    ['Help desk', 'https://app.edufurther.org/help'],
  ])('opens the app from %s', (name, href) => {
    render(<Footer active="home" />);
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
  });

  it('names the support address in full', () => {
    render(<Footer active="home" />);
    expect(screen.getByRole('link', { name: 'support@edufurther.org' })).toHaveAttribute(
      'href',
      'mailto:support@edufurther.org',
    );
  });

  it('keeps the big wordmark from screen readers', () => {
    render(<Footer active="home" />);
    expect(screen.getByText('EduFurther').closest('[aria-hidden="true"]')).not.toBeNull();
  });
});
