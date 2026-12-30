import { render, screen } from '@testing-library/react';
import { DEMO_MENTORS } from '@/content/mentees';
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

it('uses a mentor’s live photo, and initials for one who is not listed', () => {
  const [first, second] = DEMO_MENTORS;
  const { container } = render(<MenteeSteps mentors={[{ ...amaka, handle: first.handle }]} />);
  expect(container.querySelectorAll('img[src^="data:image/svg"]').length).toBeGreaterThan(0);
  expect(screen.getByText(second.initials)).toBeInTheDocument();
});

it('keeps the drawn app out of what a screen reader hears', () => {
  render(<MenteeSteps mentors={[]} />);
  expect(
    screen.getByText('Create your free account').closest('[aria-hidden="true"]'),
  ).not.toBeNull();
});
