import { render, screen } from '@testing-library/react';
import { HOW_ID } from '@/content/mentors';
import { signup } from '@/lib/links';
import { mockIntersection } from '@/test/intersection';
import { MentorSteps } from './MentorSteps';

beforeEach(() => {
  mockIntersection();
});
afterEach(() => vi.unstubAllGlobals());

it('leads to the application, and a link can lead to it', () => {
  render(<MentorSteps />);
  expect(screen.getByRole('link', { name: 'Apply to mentor' })).toHaveAttribute(
    'href',
    signup('mentor'),
  );
  const title = screen.getByRole('heading', { level: 2 });
  expect(title).toHaveAttribute('id', HOW_ID);
  expect(title).toHaveAttribute('tabindex', '-1');
});

it('opens as many hours as it says', () => {
  const { container } = render(<MentorSteps />);
  expect(screen.getAllByText('Unavailable')).toHaveLength(2);
  expect(container).toHaveTextContent('10 hrs a week');
});
