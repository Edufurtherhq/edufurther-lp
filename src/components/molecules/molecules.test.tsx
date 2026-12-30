import { render, screen } from '@testing-library/react';
import { AvatarStack } from './AvatarStack/AvatarStack';
import { Notice } from './Notice/Notice';
import { ProofPill } from './ProofPill/ProofPill';
import { Rating } from './Rating/Rating';
import { SectionHeader } from './SectionHeader/SectionHeader';

it('Rating: one decimal in words, "New" before any review', () => {
  const { rerender } = render(<Rating value={5} />);
  expect(screen.getByText('Rated 5.0 out of 5')).toBeInTheDocument();
  rerender(<Rating value={null} />);
  expect(screen.getByText('New')).toBeInTheDocument();
});

it('AvatarStack: draws no more than max', () => {
  const people = ['A', 'B', 'C'].map((initials) => ({ id: initials, initials }));
  render(<AvatarStack people={people} max={2} />);
  expect(screen.getByText('B')).toBeInTheDocument();
  expect(screen.queryByText('C')).not.toBeInTheDocument();
});

it('ProofPill: the words carry the proof; the faces are decoration, and optional', () => {
  const { container, rerender } = render(
    <ProofPill people={[{ id: '1', initials: 'AO' }]}>1,000+ members</ProofPill>,
  );
  expect(screen.getByText('AO').closest('[aria-hidden="true"]')).toBeInTheDocument();
  rerender(<ProofPill people={[]}>1,000+ members</ProofPill>);
  expect(container).toHaveTextContent(/^1,000\+ members$/);
});

it('Notice: danger interrupts, success waits', () => {
  render(
    <>
      <Notice tone="danger">Bad</Notice>
      <Notice tone="success">Good</Notice>
    </>,
  );
  expect(screen.getAllByRole('alert').map((r) => r.textContent)).toEqual(['Baderror', '']);
  expect(screen.getAllByRole('status').map((r) => r.textContent)).toEqual(['', 'Goodcheck_circle']);
});

it('Notice: its region is there before the message, so the message is announced', () => {
  const { rerender } = render(<Notice tone="success">{null}</Notice>);
  const region = screen.getByRole('status');
  expect(region).toBeEmptyDOMElement();
  rerender(<Notice tone="success">Sent</Notice>);
  expect(region).toHaveTextContent('Sent');
  // A change of tone fills the other region, which was there too.
  const alert = screen.getByRole('alert');
  rerender(<Notice tone="danger">Failed</Notice>);
  expect(screen.getByRole('alert')).toBe(alert);
  expect(alert).toHaveTextContent('Failed');
  expect(region).toBeEmptyDOMElement();
});

it('SectionHeader: highlighted parts read as one heading at the level asked for', () => {
  render(<SectionHeader as="h1" title={['Bring anything.', { text: 'Leave.', tone: 'mint' }]} />);
  expect(
    screen.getByRole('heading', { level: 1, name: 'Bring anything. Leave.' }),
  ).toBeInTheDocument();
});
