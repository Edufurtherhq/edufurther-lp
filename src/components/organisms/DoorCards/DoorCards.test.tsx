import { render, screen } from '@testing-library/react';
import { DOORS } from '@/content/home';
import { DoorCards } from './DoorCards';

it.each([
  ['Find a mentor', '/mentees', 'door_mentee'],
  ['Become a mentor', '/mentors', 'door_mentor'],
  ['Partner with us', '/partners', 'door_partner'],
])('has one short, counted link: %s', (name, href, id) => {
  render(<DoorCards doors={DOORS} />);
  expect(screen.getAllByRole('link')).toHaveLength(3);
  const link = screen.getByRole('link', { name });
  expect(link).toHaveAttribute('href', href);
  expect(link).toHaveAttribute('data-cta', id);
});
