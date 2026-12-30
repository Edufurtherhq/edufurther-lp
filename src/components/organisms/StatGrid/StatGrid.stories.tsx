import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { siteStats } from '@/test/people';
import { StatGrid } from './StatGrid';

const meta = {
  component: StatGrid,
  args: {
    title: 'A growing community with big conversations.',
    ground: 'action',
    stats: siteStats,
    items: [
      { key: 'communityMembers', label: 'community members' },
      { key: 'mentoringMinutes', label: 'mentoring minutes' },
      { key: 'sessionsHeld', label: 'sessions held' },
      { key: 'averageRating', label: 'average mentor rating' },
    ],
  },
} satisfies Meta<typeof StatGrid>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
/** One number is under its minimum: the rest close up. */
export const Three: Story = { args: { stats: { ...siteStats, sessionsHeld: 40 } } };
export const Two: Story = {
  args: { stats: { ...siteStats, sessionsHeld: 40, averageRating: null } },
};
export const Cards: Story = {
  args: {
    variant: 'card',
    ground: 'subtle',
    items: [
      {
        key: 'mentoringMinutes',
        label: 'mentoring minutes',
        source: 'Shared by mentors with mentees across the world',
      },
      {
        key: 'sessionsHeld',
        label: 'sessions held',
        source: 'One-on-one calls, from first questions to final drafts',
      },
      {
        key: 'menteesHelped',
        label: 'mentees',
        source: "Students who've had at least one session with a mentor",
      },
      {
        key: 'averageRating',
        label: 'average rating',
        source: 'From mentee reviews written after their sessions',
      },
    ],
  },
};
