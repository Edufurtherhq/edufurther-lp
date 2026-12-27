import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Notice } from './Notice';

const meta = {
  component: Notice,
  args: { tone: 'danger', children: "We couldn't send that. Check your connection and try again." },
} satisfies Meta<typeof Notice>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Danger: Story = {};
export const Success: Story = { args: { tone: 'success', children: "Thanks, we've got it." } };
