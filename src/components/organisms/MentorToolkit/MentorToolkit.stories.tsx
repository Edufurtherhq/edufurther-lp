import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { MentorToolkit } from './MentorToolkit';

const meta = {
  component: MentorToolkit,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof MentorToolkit>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
