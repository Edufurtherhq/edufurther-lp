import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Input } from '@/components/atoms/Input/Input';
import { FormField } from './FormField';

const meta = {
  component: FormField,
  args: { label: 'Work email', children: (control) => <Input type="email" {...control} /> },
} satisfies Meta<typeof FormField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Optional: Story = { args: { optional: true } };
export const WithHint: Story = { args: { hint: 'We reply to this address.' } };
export const WithError: Story = {
  args: { hint: 'We reply to this address.', error: 'Enter an email like you@school.org' },
};
