import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors, siteStats } from '@/test/people';
import { MenteeHero } from './MenteeHero';

const meta = {
  component: MenteeHero,
  parameters: { layout: 'fullscreen' },
  args: { mentors, stats: siteStats },
} satisfies Meta<typeof MenteeHero>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NothingToRead: Story = { args: { mentors: [], stats: null } };
