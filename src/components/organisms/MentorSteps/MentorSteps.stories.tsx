import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { MentorSteps } from './MentorSteps';

const meta = {
  component: MentorSteps,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof MentorSteps>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
