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
        <Select aria-label="Kind" options={options} invalid />
      </>,
    );
    for (const name of ['Name', 'Message', 'Kind'])
      expect(screen.getByLabelText(name)).toBeInvalid();
  });

  it('a select starts on its placeholder, which cannot be picked', async () => {
    render(<Select aria-label="Kind" placeholder="Choose one" options={options} />);
    const select = screen.getByRole('combobox', { name: 'Kind' });
    expect(select).toHaveValue('');
    expect(screen.getByText('Choose one')).toBeDisabled();
    await userEvent.selectOptions(select, 'b');
    expect(select).toHaveValue('b');
  });
});
