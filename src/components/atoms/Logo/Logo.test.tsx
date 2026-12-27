import { render, screen } from '@testing-library/react';
import { Logo } from './Logo';

describe('Logo', () => {
  it('keeps its proportions, so nothing shifts when it loads', () => {
    render(<Logo height={42} />);
    const logo = screen.getByRole('img', { name: 'EduFurther' });
    expect(logo).toHaveAttribute('width', '315');
    expect(logo).toHaveAttribute('height', '42');
    expect(logo).toHaveAttribute('loading', 'lazy');
  });

  it('is fetched first above the fold, and is silent inside a named link', () => {
    const { container } = render(<Logo priority alt="" />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('img')).toHaveAttribute('fetchpriority', 'high');
  });
});
