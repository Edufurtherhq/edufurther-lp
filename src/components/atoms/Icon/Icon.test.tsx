import { render, screen } from '@testing-library/react';
import { Icon } from './Icon';

describe('Icon', () => {
  it('is hidden from assistive tech when decorative', () => {
    render(<Icon name="school" />);
    expect(screen.getByText('school')).toHaveAttribute('aria-hidden', 'true');
  });

  // Translated, the ligature text no longer names a glyph and shows as clipped letters.
  it('is left alone by page translation', () => {
    render(<Icon name="school" />);
    expect(screen.getByText('school')).toHaveAttribute('translate', 'no');
  });

  it('is a named image when it carries meaning alone', () => {
    render(<Icon name="help" label="Help" />);
    expect(screen.getByRole('img', { name: 'Help' })).not.toHaveAttribute('aria-hidden');
  });
});
