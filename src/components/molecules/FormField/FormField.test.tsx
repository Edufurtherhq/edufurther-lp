import { render, screen } from '@testing-library/react';
import { Input } from '@/components/atoms/Input/Input';
import { FormField } from './FormField';

it('labels its control, and reads the error before the hint', () => {
  render(
    <FormField label="Work email" hint="We reply here." error="Enter an email">
      {(control) => <Input {...control} />}
    </FormField>,
  );
  const input = screen.getByLabelText('Work email');
  expect(input).toBeInvalid();
  const ids = input.getAttribute('aria-describedby')?.split(' ') ?? [];
  expect(ids.map((id) => document.getElementById(id)?.textContent)).toEqual([
    'errorEnter an email',
    'We reply here.',
  ]);
});

it('describes nothing when there is nothing to say', () => {
  render(<FormField label="Name">{(control) => <Input {...control} />}</FormField>);
  expect(screen.getByLabelText('Name')).not.toHaveAttribute('aria-describedby');
});
