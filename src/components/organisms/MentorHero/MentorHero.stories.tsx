import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors, reviews, siteStats } from '@/test/people';
import { MentorHero } from './MentorHero';

const meta = {
  component: MentorHero,
  parameters: { layout: 'fullscreen' },
  args: { mentors, stats: siteStats, reviews: [reviews[0]!] },
} satisfies Meta<typeof MentorHero>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Two who can be booked, with a review each, take turns. */
export const Default: Story = {
  args: {
    mentors: [mentors[0]!, { ...mentors[1]!, school: 'Alder University' }, ...mentors.slice(2)],
    reviews,
  },
};
export const One: Story = {};
/** Nobody has held a session yet, and no review is theirs: the scene has no name around it. */
export const NothingToRead: Story = { args: { mentors: [], stats: null, reviews: [] } };
