import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ClosingLine } from './ClosingLine';

const meta = {
  component: ClosingLine,
  args: { children: 'You need someone who understands the journey.' },
} satisfies Meta<typeof ClosingLine>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { size: 'sm' } };
