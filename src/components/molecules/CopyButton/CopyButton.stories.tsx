import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CopyButton } from './CopyButton';

const meta = {
  component: CopyButton,
  args: { value: 'https://example.org', what: 'your invite link' },
} satisfies Meta<typeof CopyButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Some in-app browsers cannot copy at all. */
export const Failed: Story = {
  beforeEach: () => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
    return () => Reflect.deleteProperty(navigator, 'clipboard');
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
  },
};
