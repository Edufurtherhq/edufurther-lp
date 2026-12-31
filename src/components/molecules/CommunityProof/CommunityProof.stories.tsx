import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors, siteStats } from '@/test/people';
import { CommunityProof } from './CommunityProof';

const meta = {
  component: CommunityProof,
  args: { mentors, stats: siteStats },
} satisfies Meta<typeof CommunityProof>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { globals: { backgrounds: { value: 'blue' } } };
/** As on Mentors. */
export const Starred: Story = {
  args: { starred: true, tone: 'dark' },
  globals: { backgrounds: { value: 'navy' } },
};
/** As on Mentees. */
export const Large: Story = {
  args: { starred: true, size: 'lg' },
  globals: { backgrounds: { value: 'blue' } },
};
export const RatingAlone: Story = {
  args: { starred: true, stats: { ...siteStats, communityMembers: 10 } },
  globals: { backgrounds: { value: 'blue' } },
};
export const NoNumbers: Story = {
  args: { stats: null },
  globals: { backgrounds: { value: 'blue' } },
};
