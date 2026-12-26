import { render, screen } from '@testing-library/react';
import { Icon } from './Icon';

describe('Icon', () => {
  it('is hidden from assistive tech when decorative', () => {
    render(<Icon name="school" />);
    expect(screen.getByText('school')).toHaveAttribute('aria-hidden', 'true');
  });

  it('is a named image when it carries meaning alone', () => {
    render(<Icon name="help" label="Help" />);
    expect(screen.getByRole('img', { name: 'Help' })).not.toHaveAttribute('aria-hidden');
  });
});
