import { render, screen } from '@testing-library/react';
import { PAGES } from '@/content/pages';
import { EMAILS } from '@/content/emails';
import { support } from '@/lib/links';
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
    expect(screen.queryByRole('link', { name: /Fundable/ })).toBeNull();
    expect(screen.getAllByText('Coming soon')).toHaveLength(2);
  });

  it('opens the live tool in this tab: it is ours', () => {
    render(<Footer active="home" />);
    const link = screen.getByRole('link', { name: 'Scholarship Finder' });
    expect(link).toHaveAttribute('href', 'https://scholarships.edufurther.org');
    expect(link).not.toHaveAttribute('target');
  });

  it('opens the FAQ of the page you are on, or the general one', () => {
    PAGES.mentee.soon = false;
    PAGES.mentor.soon = true;
    const hrefs = (['home', 'mentee', 'mentor', 'partner'] as const).map((page) => {
      const { unmount } = render(<Footer active={page} />);
      const href = screen.getByRole('link', { name: 'FAQ' }).getAttribute('href');
      unmount();
      return href;
    });
    // Mentors has questions of its own, but its page is still to come.
    expect(hrefs).toEqual(['/#faq', '/mentees#faq', '/#faq', '/#faq']);
  });

  it('has the log-in the nav drops on phones', () => {
    render(<Footer active="home" />);
    expect(screen.getByRole('link', { name: 'Log in' })).toHaveAttribute(
      'href',
      'https://app.edufurther.org/login',
    );
  });

  it('has help a visitor can read without logging in, in a new tab', () => {
    render(<Footer active="home" />);
    for (const name of [/^Help desk/, /^Community guidelines/, /^Who can mentor/]) {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link.getAttribute('href')).not.toContain('app.edufurther.org');
    }
  });

  it('names the support address in full, and starts the email that fits the page', () => {
    for (const page of ['home', 'mentor'] as const) {
      const { unmount } = render(<Footer active={page} />);
      expect(screen.getByRole('link', { name: 'support@edufurther.org' })).toHaveAttribute(
        'href',
        support(EMAILS[page]),
      );
      unmount();
    }
  });

  it('keeps the big wordmark from screen readers', () => {
    render(<Footer active="home" />);
    expect(screen.getByText('EduFurther').closest('[aria-hidden="true"]')).not.toBeNull();
  });
});
