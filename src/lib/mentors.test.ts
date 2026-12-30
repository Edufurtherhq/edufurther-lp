import { mentors } from '@/test/people';
import { toTravellers } from './mentors';

it('sends the browser only the mentors it can pin, and only what it draws', () => {
  const sent = toTravellers(mentors);
  expect(sent.map((t) => t.country)).toEqual(['United Kingdom', 'Germany']);
  expect(Object.keys(sent[0]!)).toEqual(['handle', 'initials', 'photo', 'country']);
});
