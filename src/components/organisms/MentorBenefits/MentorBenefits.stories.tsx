import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors, reviews } from '@/test/people';
import { MentorBenefits } from './MentorBenefits';

const meta = {
  component: MentorBenefits,
  parameters: { layout: 'fullscreen' },
  args: { mentors, reviews, paid: true },
} satisfies Meta<typeof MentorBenefits>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Paid sessions are not mentioned yet: no gap where they were. */
export const NothingPaid: Story = { args: { paid: false } };
/** Nothing could be read: no profile and no faces, and the app's own words in place of reviews. */
export const NobodyToShow: Story = { args: { mentors: [], reviews: [] } };
