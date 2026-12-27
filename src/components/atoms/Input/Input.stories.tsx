import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Input, Select, Textarea } from './Input';

const meta = {
  component: Input,
  args: { 'aria-label': 'Your name', placeholder: 'Full name' },
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { value: 'university', label: 'University' },
  { value: 'other', label: 'Something else' },
];

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: 'Amaka Okafor' } };
export const Invalid: Story = { args: { invalid: true } };
export const Disabled: Story = { args: { defaultValue: 'Amaka Okafor', disabled: true } };
export const Multiline: Story = {
  render: () => <Textarea aria-label="Message" placeholder="What would you like to do together?" />,
};
export const Choice: Story = {
  render: () => <Select aria-label="Kind" placeholder="Choose one" options={options} />,
};
export const ChoiceMade: Story = {
  render: () => <Select aria-label="Kind" defaultValue="university" options={options} />,
};
export const ChoiceInvalid: Story = {
  render: () => <Select aria-label="Kind" placeholder="Choose one" options={options} invalid />,
};
