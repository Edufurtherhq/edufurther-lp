import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors } from '@/test/people';
import { MeetGlobe } from './MeetGlobe';

const meta = {
  component: MeetGlobe,
  parameters: { layout: 'fullscreen' },
  args: { mentors },
} satisfies Meta<typeof MeetGlobe>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
