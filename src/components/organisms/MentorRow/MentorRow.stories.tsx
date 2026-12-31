import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { stories } from '@/test/people';
import { MentorRow } from './MentorRow';

const meta = {
  component: MentorRow,
  parameters: { layout: 'fullscreen' },
  args: {
    mentors: stories,
    title: ['Different journeys.', { text: 'Shared experiences.', tone: 'action' }],
    lead: 'Every mentor has a story.',
  },
} satisfies Meta<typeof MentorRow>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
