import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AnimatedText } from './AnimatedText';

const meta = {
  component: AnimatedText,
  args: { text: 'Every journey starts with one good conversation.', by: 'word' },
} satisfies Meta<typeof AnimatedText>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Words: Story = {};
export const Typed: Story = { args: { by: 'char', caret: true } };
