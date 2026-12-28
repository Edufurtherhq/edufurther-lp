import { render, screen } from '@testing-library/react';
import { amaka, mentors } from '@/test/people';
import { MentorCard } from './MentorCard';

const [, kofi, noor, sam] = mentors;

describe('MentorCard', () => {
  it('links to the profile, and is counted', () => {
    render(<MentorCard mentor={amaka} />);
    const link = screen.getByRole('link', { name: /Amaka Example/ });
    expect(link).toHaveAttribute('href', 'https://app.edufurther.org/mentors/amaka-example');
    expect(link).toHaveAttribute('data-cta-target', 'profile');
    expect(link).toHaveTextContent("Master's, Public Health · Alder University");
    expect(screen.getByRole('heading', { name: 'Amaka Example' })).toBeInTheDocument();
  });

  it('leaves out what the profile leaves out', () => {
    render(<MentorCard mentor={sam!} />);
    expect(screen.getByRole('link')).toHaveAccessibleName('Sam Example');
    expect(screen.queryByText(/null|·|,/)).not.toBeInTheDocument();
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
