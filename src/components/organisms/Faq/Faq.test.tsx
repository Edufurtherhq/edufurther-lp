import { render, screen } from '@testing-library/react';
import { EMAILS } from '@/content/emails';
import { support } from '@/lib/links';
import { Faq } from './Faq';

const items = [
  { question: 'Is it free?', answer: 'Yes, it is.' },
  { question: 'Who are the mentors?', answer: 'People who made the move.' },
];

it('is a named section a link can lead to, with the first answer open', () => {
  render(<Faq page="mentor" title="Before you apply" lead="Still wondering?" items={items} />);
  const section = screen.getByRole('region', { name: 'Before you apply' });
  expect(section).toHaveAttribute('id', 'faq');
  const answers = [...section.querySelectorAll('details')];
  expect(answers.map(({ open }) => open)).toEqual([true, false]);
  // One name between them is what makes the browser close the others.
  expect(new Set(answers.map((answer) => answer.getAttribute('name'))).size).toBe(1);
  expect(screen.getByRole('heading', { level: 3, name: 'Is it free?' })).toBeInTheDocument();
});

it('starts the email that fits the page', () => {
  render(<Faq page="mentor" title="Before you apply" lead="Still wondering?" items={items} />);
  expect(screen.getByRole('link', { name: 'support@edufurther.org' })).toHaveAttribute(
    'href',
    support(EMAILS.mentor),
  );
});
