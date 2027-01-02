import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Notice } from './Notice';

const meta = {
  component: Notice,
  args: {
    tone: 'danger',
    children: (
      <>
        Something went wrong. Write to us at <a href="mailto:us@example.com">us@example.com</a>.
      </>
    ),
  },
} satisfies Meta<typeof Notice>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Danger: Story = {};
export const Success: Story = { args: { tone: 'success', children: "Thanks, we've got it." } };
