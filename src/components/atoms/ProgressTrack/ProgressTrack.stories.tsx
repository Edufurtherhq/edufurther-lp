import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ProgressTrack } from './ProgressTrack';

const meta = {
  component: ProgressTrack,
  args: { bar: { style: { width: '60%' } } },
} satisfies Meta<typeof ProgressTrack>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = {};
export const Empty: Story = { args: { bar: null } };
export const Dark: Story = {
  args: { tone: 'dark' },
  globals: { backgrounds: { value: 'navy' } },
};
