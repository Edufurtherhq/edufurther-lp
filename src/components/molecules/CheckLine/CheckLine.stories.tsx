import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CheckLine } from './CheckLine';

const meta = {
  component: CheckLine,
  args: { children: 'Free to sign up. Your first session is free.' },
} satisfies Meta<typeof CheckLine>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
