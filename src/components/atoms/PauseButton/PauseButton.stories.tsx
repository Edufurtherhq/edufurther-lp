import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { PauseButton } from './PauseButton';

const meta = {
  component: PauseButton,
  args: { label: 'Schools', paused: true, onToggle: () => {} },
} satisfies Meta<typeof PauseButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Paused: Story = {};
/** Seen only under a pointer, on focus, or on touch. */
export const Playing: Story = { args: { paused: false } };
