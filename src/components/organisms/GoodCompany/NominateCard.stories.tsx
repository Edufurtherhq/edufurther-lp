import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { withoutClipboard } from '@/test/clipboard';
import { mentors } from '@/test/people';
import { NominateCard } from './NominateCard';

const meta = {
  component: NominateCard,
  args: { mentors, invite: 'https://edufurther.org' },
} satisfies Meta<typeof NominateCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** The address stays in view, to be selected by hand. */
export const CouldNotCopy: Story = {
  beforeEach: withoutClipboard,
  play: ({ canvas, userEvent }) => userEvent.click(canvas.getByRole('button', { name: /Copy/ })),
};
