import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { reviews } from '@/test/people';
import { ReviewMarquee } from './ReviewMarquee';

const twelve = [...reviews, ...reviews.map((r) => ({ ...r, id: `${r.id}-b` }))];

const meta = {
  component: ReviewMarquee,
  args: { reviews },
  parameters: { layout: 'fullscreen' },
  globals: { backgrounds: { value: 'navy' } },
} satisfies Meta<typeof ReviewMarquee>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OneRow: Story = {};
export const TwoRows: Story = { args: { reviews: twelve, rows: 2 } };
/** Asked for two rows with too few reviews to fill them. */
export const TooFewForTwo: Story = { args: { rows: 2 } };
