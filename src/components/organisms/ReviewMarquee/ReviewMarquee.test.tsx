import { render, screen } from '@testing-library/react';
import { mockReducedMotion } from '@/test/intersection';
import { reviews } from '@/test/people';
import { ReviewMarquee } from './ReviewMarquee';

beforeEach(() => mockReducedMotion(false));
afterEach(() => vi.unstubAllGlobals());

const twelve = [...reviews, ...reviews.map((r) => ({ ...r, id: `${r.id}-b` }))];

describe('ReviewMarquee', () => {
  it('says who mentored them, with or without a school', () => {
    render(<ReviewMarquee reviews={reviews} />);
    expect(screen.getAllByText('Mentored by Amaka · Alder University')).not.toHaveLength(0);
    expect(screen.getAllByText('Mentored by Noor · EduFurther mentor')).not.toHaveLength(0);
  });

  it('splits into two rows only when both can be filled', () => {
    const { rerender } = render(<ReviewMarquee reviews={twelve} rows={2} />);
    expect(screen.getAllByRole('group')).toHaveLength(2);
    expect(screen.getAllByRole('figure')).toHaveLength(12);
    rerender(<ReviewMarquee reviews={reviews} rows={2} />);
    expect(screen.getAllByRole('group')).toHaveLength(1);
    expect(screen.getAllByRole('figure')).toHaveLength(6);
  });

  it('is not there without reviews', () => {
    expect(render(<ReviewMarquee reviews={[]} />).container).toBeEmptyDOMElement();
  });
});
