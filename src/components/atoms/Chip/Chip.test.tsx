import { render, screen } from '@testing-library/react';
import { Chip } from './Chip';

describe('Chip', () => {
  it('says only its words: the dot and the icon are decoration', () => {
    render(
      <p>
        <Chip tone="live">Live</Chip>
        <Chip tone="available">Available</Chip>
        <Chip tone="blue" icon="school">
          Scholarships
        </Chip>
      </p>,
    );
    expect(screen.getByText('Live').querySelector('[aria-hidden="true"]')).toBeInTheDocument();
    expect(screen.getByText('Available').querySelector('[aria-hidden="true"]')).toBeInTheDocument();
    expect(screen.getByText('school')).toHaveAttribute('aria-hidden', 'true');
  });
});
