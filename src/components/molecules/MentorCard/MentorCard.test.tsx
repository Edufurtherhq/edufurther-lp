import { render, screen } from '@testing-library/react';
import { amaka, mentors, stories } from '@/test/people';
import { MentorCard } from './MentorCard';

const [, kofi, noor] = mentors;

describe('MentorCard', () => {
  it('links to the profile by name alone, and is counted', () => {
    render(<MentorCard mentor={stories[0]!} variant="story" />);
    const link = screen.getByRole('link', { name: 'Amaka Example' });
    expect(link).toHaveAttribute('href', 'https://app.edufurther.org/mentors/amaka-example');
    expect(link).toHaveAttribute('data-cta-target', 'profile');
    expect(screen.getByRole('heading', { name: 'Amaka Example' })).toBeInTheDocument();
  });

  it('story: gives their words, what backs them up, and two topics with how many more', () => {
    const { rerender } = render(<MentorCard mentor={stories[0]!} variant="story" />);
    const card = screen.getByRole('article');
    expect(card).toHaveTextContent("Master's, Public Health · Alder University");
    expect(card).toHaveTextContent('United Kingdom');
    expect(card).toHaveTextContent('I moved from Enugu to Leeds');
    expect(card).toHaveTextContent('Alder Global Scholarship 2025');
    expect(card).toHaveTextContent('103 sessions held');
    expect(card).toHaveTextContent(/SOP and essay reviews\s*Interview practice\s*\+2 more/);
    expect(card).not.toHaveTextContent('Visa steps');
    rerender(<MentorCard mentor={stories[1]!} variant="story" />);
    expect(card).toHaveTextContent('Grad school strategy');
    expect(card).not.toHaveTextContent('more');
  });

  it('leaves out what the profile leaves out', () => {
    render(<MentorCard mentor={stories[3]!} variant="story" />);
    // The initials would show in place of a photo; Sam has one.
    expect(screen.getByRole('article')).toHaveTextContent(/^Sam Example$/);
  });

  it('compact: says how much they have done, in good grammar', () => {
    const { rerender } = render(<MentorCard mentor={amaka} variant="compact" />);
    expect(screen.getByText('20 reviews · 103 sessions')).toBeInTheDocument();
    expect(screen.getByText('Rated 4.8 out of 5')).toBeInTheDocument();
    rerender(<MentorCard mentor={kofi!} variant="compact" />);
    expect(screen.getByText('1 review · 1 session')).toBeInTheDocument();
    rerender(<MentorCard mentor={noor!} variant="compact" />);
    expect(screen.getByText('New')).toBeInTheDocument();
    expect(screen.queryByText(/session/)).not.toBeInTheDocument();
    rerender(<MentorCard mentor={{ ...amaka, reviews: 0 }} variant="compact" />);
    expect(screen.getByText('103 sessions')).toBeInTheDocument();
  });
});
