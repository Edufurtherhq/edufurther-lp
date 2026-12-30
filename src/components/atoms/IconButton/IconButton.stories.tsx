import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { IconButton } from './IconButton';

const meta = { component: IconButton, args: { icon: 'close', label: 'Close' } } satisfies Meta<
  typeof IconButton
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Unavailable: Story = { args: { 'aria-disabled': true } };
