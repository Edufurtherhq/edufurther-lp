import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { DrawnSearch } from './DrawnSearch';

const meta = {
  component: DrawnSearch,
  args: { children: 'best countries for a master’s' },
} satisfies Meta<typeof DrawnSearch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Quiet: Story = { args: { quiet: true } };
export const Small: Story = { args: { quiet: true, small: true } };
export const Caret: Story = { args: { caret: true } };
