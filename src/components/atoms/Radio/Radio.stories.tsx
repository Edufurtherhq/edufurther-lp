import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Radio } from './Radio';

const meta = {
  component: Radio,
  args: { name: 'agreed', children: 'Yes, they said yes' },
} satisfies Meta<typeof Radio>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Group: Story = {
  render: () => (
    <fieldset>
      <legend>Have you asked them?</legend>
      <Radio name="asked" value="yes">
        Yes
      </Radio>
      <Radio name="asked" value="no">
        Not yet
      </Radio>
    </fieldset>
  ),
};
