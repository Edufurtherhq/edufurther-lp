import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors, reviews } from '@/test/people';
import { MentorBenefits } from './MentorBenefits';

const meta = {
  component: MentorBenefits,
  parameters: { layout: 'fullscreen' },
  args: { mentors, reviews },
} satisfies Meta<typeof MentorBenefits>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Nothing could be read: no profile and no faces, and the app's own words in place of reviews. */
export const NobodyToShow: Story = { args: { mentors: [], reviews: [] } };
