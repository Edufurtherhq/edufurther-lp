import { render, screen } from '@testing-library/react';
import { DEMO_GUIDE, DEMO_MENTORS } from '@/content/mentees';
import { mockIntersection } from '@/test/intersection';
import { amaka } from '@/test/people';
import { MenteeSteps } from './MenteeSteps';

beforeEach(() => {
  mockIntersection();
});
afterEach(() => vi.unstubAllGlobals());

it('leads to sign-up as a mentee', () => {
  render(<MenteeSteps mentors={[]} />);
  expect(screen.getByRole('link', { name: 'Sign up for free' })).toHaveAttribute(
    'href',
    expect.stringMatching(/\/signup\?role=mentee$/),
  );
});

it('says only what a mentor’s live profile says, and nothing for one who is not listed', () => {
  const [first, second] = DEMO_MENTORS;
  const { container } = render(<MenteeSteps mentors={[{ ...amaka, handle: first.handle }]} />);
  expect(container.querySelectorAll('img[src^="data:image/svg"]').length).toBeGreaterThan(0);
  expect(screen.getByText("Master's, Public Health · Alder University")).toBeInTheDocument();
  expect(screen.getByText(`${DEMO_GUIDE.firstName} · Alder University`)).toBeInTheDocument();
  expect(screen.getByText(second.initials)).toBeInTheDocument();
  expect(screen.getAllByText(/out of 5/)).toHaveLength(1);
});

it('keeps the drawn app out of what a screen reader hears', () => {
  render(<MenteeSteps mentors={[]} />);
  expect(
    screen.getByText('Create your free account').closest('[aria-hidden="true"]'),
  ).not.toBeNull();
});
