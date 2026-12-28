import { render, screen } from '@testing-library/react';
import { mentors, siteStats } from '@/test/people';
import { HomeHero } from './HomeHero';

const faces = [{ id: '1', initials: 'AE' }];
const hero = (props: Partial<Parameters<typeof HomeHero>[0]> = {}) =>
  render(<HomeHero stats={siteStats} faces={faces} travellers={mentors} {...props} />);

describe('HomeHero', () => {
  it('is titled as one sentence, and offers both ways in', () => {
    hero();
    const name = 'Every journey abroad starts with one good conversation.';
    expect(screen.getByRole('heading', { level: 1, name })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Find a mentor' })).toHaveAttribute('href', '/mentees');
    expect(screen.getByRole('link', { name: 'Become a mentor' })).toHaveAttribute(
      'href',
      '/mentors',
    );
  });

  it('shows only the numbers worth showing', () => {
    const { rerender } = hero();
    const both = '1,000+ community members · 4.7/5 average mentor rating';
    expect(screen.getByText(both)).toBeInTheDocument();
    rerender(
      <HomeHero stats={{ ...siteStats, ratingCount: 2 }} faces={faces} travellers={mentors} />,
    );
    expect(screen.getByText('1,000+ community members')).toBeInTheDocument();
  });

  it('says it in words without numbers, and nothing at all without faces', () => {
    const words = 'Mentors who’ve navigated the journey';
    const { rerender } = hero({ stats: null });
    expect(screen.getByText(words)).toBeInTheDocument();
    rerender(<HomeHero stats={null} faces={[]} travellers={[]} />);
    expect(screen.queryByText(words)).not.toBeInTheDocument();
  });

  it('keeps the drawn conversation from screen readers', () => {
    hero();
    expect(screen.getByText(/Which schools/).closest('[aria-hidden="true"]')).toBeInTheDocument();
  });
});
