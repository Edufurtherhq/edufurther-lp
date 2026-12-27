import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CONSENT_COPY } from '@/content/consent';
import { ConsentBanner } from './ConsentBanner';

const meta = {
  component: ConsentBanner,
  parameters: { layout: 'fullscreen' },
  args: { onAnswer: () => {} },
  decorators: [
    (Story) => (
      <div style={{ minHeight: 420 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ConsentBanner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Expanded: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: CONSENT_COPY.more }));
  },
};
