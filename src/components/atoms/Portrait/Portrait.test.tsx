import { fireEvent, render, screen } from '@testing-library/react';
import { Portrait } from './Portrait';

const photo = (container: HTMLElement) => container.querySelector('img');

describe('Portrait', () => {
  it('shows initials when the photo fails, and tries a new one', () => {
    const { container, rerender } = render(<Portrait src="/a.png" initials="AE" sizes="1px" />);
    fireEvent.error(photo(container)!);
    expect(screen.getByText('AE')).toBeInTheDocument();
    rerender(<Portrait src="/b.png" initials="AE" sizes="1px" />);
    expect(photo(container)).toBeInTheDocument();
  });

  it('keeps the face in view when cropped', () => {
    const { container } = render(
      <Portrait src="/a.png" initials="AE" sizes="1px" focus={{ x: 0.25, y: 0.4 }} />,
    );
    expect(photo(container)!.style.getPropertyValue('--focus')).toBe('25% 40%');
  });
});
