import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CopyButton } from './CopyButton';

const meta = {
  component: CopyButton,
  args: { value: 'https://example.org', label: 'Copy your invite link' },
} satisfies Meta<typeof CopyButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
