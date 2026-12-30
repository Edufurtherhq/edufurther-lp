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

  it('gives phones the icon alone, and keeps its name', () => {
    const { container } = render(<Logo markOnPhones />);
    const phone = container.querySelector('source');
    expect(phone).toHaveAttribute('media', '(max-width: 760px)');
    expect(phone).toHaveAttribute('srcset', '/brand/edufurther-mark-256.png');
    expect(screen.getByRole('img', { name: 'EduFurther' })).toBeInTheDocument();
  });

  it('is fetched first above the fold, and is silent inside a named link', () => {
    const { container } = render(<Logo priority alt="" />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('img')).toHaveAttribute('fetchpriority', 'high');
  });
});
