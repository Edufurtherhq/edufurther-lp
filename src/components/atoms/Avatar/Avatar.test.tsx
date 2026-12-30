import { fireEvent, render, screen } from '@testing-library/react';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('falls back to initials when the photo fails, and tries a new photo', () => {
    const { rerender } = render(<Avatar src="/a.png" initials="AO" alt="Amaka" />);
    fireEvent.error(screen.getByRole('img', { name: 'Amaka' }));
    expect(screen.getByText('AO')).toHaveAccessibleName('Amaka');
    rerender(<Avatar src="/b.png" initials="AO" alt="Amaka" />);
    expect(screen.queryByText('AO')).not.toBeInTheDocument();
  });

  it('is hidden when the name is written beside it', () => {
    render(<Avatar initials="AO" alt="" />);
    expect(screen.getByText('AO')).toHaveAttribute('aria-hidden', 'true');
  });
});
