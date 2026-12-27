import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Radio } from './Radio';

it('picks one of a group, by its words or the arrow keys', async () => {
  render(
    <fieldset>
      <legend>Have you asked them?</legend>
      <Radio name="asked" value="yes">
        Yes
      </Radio>
      <Radio name="asked" value="no">
        Not yet
      </Radio>
    </fieldset>,
  );
  await userEvent.click(screen.getByText('Yes'));
  expect(screen.getByRole('radio', { name: 'Yes' })).toBeChecked();
  await userEvent.keyboard('{ArrowDown}');
  expect(screen.getByRole('radio', { name: 'Not yet' })).toBeChecked();
  expect(screen.getByRole('radio', { name: 'Yes' })).not.toBeChecked();
});
