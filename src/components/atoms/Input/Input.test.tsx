import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input, Select, Textarea } from './Input';

const options = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Beta' },
];

describe('fields', () => {
  it('invalid becomes aria-invalid', () => {
    render(
      <>
        <Input aria-label="Name" invalid />
        <Textarea aria-label="Message" invalid />
      </>,
    );
    for (const name of ['Name', 'Message']) expect(screen.getByLabelText(name)).toBeInvalid();
  });

  it('a select takes one of its options', async () => {
    render(<Select aria-label="Kind" options={options} />);
    const select = screen.getByRole('combobox', { name: 'Kind' });
    await userEvent.selectOptions(select, 'Beta');
    expect(select).toHaveValue('b');
  });
});
