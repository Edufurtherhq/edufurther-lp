import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Dialog } from './Dialog';

const meta = {
  component: Dialog,
  args: {
    open: true,
    onClose: () => {},
    titleId: 'title',
    children: (
      <>
        <h2 id="title" tabIndex={-1}>
          A question
        </h2>
        <p>What it needs from you.</p>
      </>
    ),
  },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};
