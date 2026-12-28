import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { reviews } from '@/test/people';
import { ReviewCard } from './ReviewCard';

const meta = {
  component: ReviewCard,
  args: { review: reviews[0]! },
  globals: { backgrounds: { value: 'navy' } },
} satisfies Meta<typeof ReviewCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** No topic, and a mentor who names no school. */
export const Bare: Story = { args: { review: { ...reviews[1]!, mentorSchool: null } } };
export const VeryLong: Story = {
  args: { review: { ...reviews[5]!, quote: Array(4).fill(reviews[5]!.quote).join(' ') } },
};
