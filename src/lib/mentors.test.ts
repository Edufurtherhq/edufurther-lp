import { mentors } from '@/test/people';
import { shortSchool, toTravellers } from './mentors';

it('sends the browser only the mentors it can pin, and only what it draws', () => {
  const sent = toTravellers(mentors);
  expect(sent.map((t) => t.country)).toEqual(['United Kingdom', 'Germany']);
  expect(Object.keys(sent[0]!)).toEqual(['handle', 'initials', 'photo', 'country', 'label']);
  expect(sent.map((t) => t.label)).toEqual(['Alder', 'Germany']);
});

it.each([
  ['University of Bristol', 'Bristol'],
  ['Universiti Malaya', 'Malaya'],
  ['The University of Tennessee, Knoxville', 'Tennessee'],
  ['Erciyes University', 'Erciyes'],
  ['Munster Technological University', null],
  ['The Open University', null],
  ['National University', null],
  ['University College Cork', null],
  ['Imperial', null],
])('says %s on a pin as %s', (school, short) => {
  expect(shortSchool(school)).toBe(short);
});
