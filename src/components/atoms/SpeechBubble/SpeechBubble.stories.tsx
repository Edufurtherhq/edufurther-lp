import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SpeechBubble } from './SpeechBubble';

const meta = {
  component: SpeechBubble,
  args: { children: 'Open with your story, not a cliché.' },
} satisfies Meta<typeof SpeechBubble>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
