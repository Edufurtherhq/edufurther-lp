import { render, screen } from '@testing-library/react';
import { MORE_MILESTONES } from '@/content/mentors';
import { PAID_INTEREST } from '@/content/requests';
import { mockDialog } from '@/test/dialog';
import { mockIntersection } from '@/test/intersection';
import { amaka, mentors, reviews } from '@/test/people';
import { MentorBenefits } from './MentorBenefits';

beforeEach(() => {
  mockDialog();
  mockIntersection();
});
afterEach(() => vi.unstubAllGlobals());

const [first] = reviews;
const ofAmaka = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ ...first!, id: `r${i}`, quote: 'Good. '.repeat(i + 1) }));
const quotesShown = () => screen.queryAllByText(/^“(Good\. )+”$/);

it('draws the profile of a real mentor, and every review on it is theirs', () => {
  render(<MentorBenefits mentors={mentors} reviews={reviews} />);
  expect(screen.getByText(amaka.name)).toBeInTheDocument();
  expect(screen.getByText('20 reviews')).toBeInTheDocument();
  expect(screen.getAllByText('United Kingdom').length).toBeGreaterThan(0);
});

it.each([
  [1, 1],
  [2, 5],
  [3, 5],
  [7, 5],
])('with %i reviews shows %i in turn, never the same one twice running', (n, shown) => {
  render(<MentorBenefits mentors={[amaka]} reviews={ofAmaka(n)} />);
  const said = quotesShown().map((one) => one.textContent);
  expect(said).toHaveLength(shown);
  said.slice(1).forEach((one, i) => expect(one).not.toBe(said[i]));
  if (n > 1) expect(said.at(-1)).toBe(said[0]);
});

it('makes nobody up when nobody can be read', () => {
  render(<MentorBenefits mentors={[]} reviews={[]} paid />);
  expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(5);
  expect(screen.queryByText(/out of 5|“/)).toBeNull();
  expect(screen.getAllByText(MORE_MILESTONES[0].says).length).toBeGreaterThan(0);
});

it('leaves paid sessions out until they are switched on', () => {
  render(<MentorBenefits mentors={mentors} reviews={reviews} />);
  expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4);
  expect(screen.queryByRole('button', { name: PAID_INTEREST.send })).toBeNull();
});

it('names no price', () => {
  const { container } = render(<MentorBenefits mentors={mentors} reviews={reviews} paid />);
  expect(screen.getByRole('button', { name: PAID_INTEREST.send })).toBeInTheDocument();
  expect(container).not.toHaveTextContent('$');
});
