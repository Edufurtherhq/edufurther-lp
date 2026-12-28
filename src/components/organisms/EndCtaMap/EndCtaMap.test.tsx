import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EndCtaMap } from './EndCtaMap';

it('is a named section with the search in it, and a map that can be stopped', async () => {
  render(
    <EndCtaMap
      title={['Your story starts with', { text: 'one conversation.', tone: 'mint' }]}
      lead="Ask the questions."
      search={{ label: 'Topic', placeholder: 'Topic', countryLabel: 'Country', cta: 'Find' }}
    >
      <a href="/mentors">Become a mentor</a>
    </EndCtaMap>,
  );
  const section = screen.getByRole('region', { name: 'Your story starts with one conversation.' });
  expect(section).toContainElement(screen.getByRole('search'));
  expect(section).toContainElement(screen.getByRole('link', { name: 'Become a mentor' }));
  await userEvent.click(screen.getByRole('button', { name: 'Pause: Map' }));
  expect(section.querySelector('[data-still]')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Play: Map' }));
  expect(section.querySelector('[data-still]')).toBeNull();
});
