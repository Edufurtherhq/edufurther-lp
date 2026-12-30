import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { DEMO_MENTORS } from '@/content/mentees';
import { amaka } from '@/test/people';
import { MenteeSteps } from './MenteeSteps';

const meta = {
  component: MenteeSteps,
  args: { mentors: DEMO_MENTORS.map(({ handle }) => ({ ...amaka, handle })) },
} satisfies Meta<typeof MenteeSteps>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NobodyListed: Story = { args: { mentors: [] } };
