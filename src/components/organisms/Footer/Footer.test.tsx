import { render, screen } from '@testing-library/react';
import { Footer } from './Footer';

describe('Footer', () => {
  it('has no dead link: a tool with no address is text', () => {
    render(<Footer active="home" />);
    for (const link of screen.getAllByRole('link')) {
      expect(link.getAttribute('href')).toMatch(/^(\/|https:|mailto:)/);
    }
    expect(screen.queryByRole('link', { name: /Scholarship Finder/ })).toBeNull();
    expect(screen.getAllByText('Coming soon')).toHaveLength(3);
  });

  it('opens the FAQ of the page you are on', () => {
    const { rerender } = render(<Footer active="mentor" />);
    expect(screen.getByRole('link', { name: 'FAQ' })).toHaveAttribute('href', '#faq');
    rerender(<Footer active="partner" />);
    expect(screen.getByRole('link', { name: 'FAQ' })).toHaveAttribute('href', '/mentees#faq');
  });

  it('has the log-in the nav drops on phones', () => {
    render(<Footer active="home" />);
    expect(screen.getByRole('link', { name: 'Log in' })).toHaveAttribute(
      'href',
      'https://app.edufurther.org/login',
    );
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
