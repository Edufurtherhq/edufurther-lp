import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ChatRow } from './ChatRow';

const meta = {
  component: ChatRow,
  args: {
    initials: 'A',
    size: 42,
    name: 'Adaeze',
    at: '9:14',
    says: 'Hi! Sorry to bother you. How did you get the scholarship?',
    unread: 3,
  },
} satisfies Meta<typeof ChatRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Unread: Story = {};
export const Read: Story = { args: { unread: undefined } };
