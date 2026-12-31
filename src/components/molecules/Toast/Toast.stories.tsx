import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Toast } from './Toast';

const meta = {
  component: Toast,
  args: { icon: 'event_available', children: 'New booking' },
} satisfies Meta<typeof Toast>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Row: Story = { args: { size: 'row' } };
export const Small: Story = { args: { size: 'sm' } };
