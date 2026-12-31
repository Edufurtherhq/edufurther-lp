import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { amaka } from '@/test/people';
import { VideoTile } from './VideoTile';

const meta = {
  component: VideoTile,
  args: { who: { initials: 'AO', listed: amaka }, label: 'Amaka', sizes: '320px' },
  decorators: [
    (Story) => (
      <div style={{ display: 'grid', width: 320, height: 200 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof VideoTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NotListed: Story = { args: { who: { initials: 'AO' } } };
