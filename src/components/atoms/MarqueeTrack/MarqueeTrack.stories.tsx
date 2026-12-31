import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { MarqueeTrack } from './MarqueeTrack';

const meta = {
  component: MarqueeTrack,
  args: { speed: 20, children: <p>Passing by</p> },
  decorators: [
    (Story) => (
      <div style={{ overflow: 'hidden' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MarqueeTrack>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
