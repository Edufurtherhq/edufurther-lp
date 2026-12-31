import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ColorCard } from './ColorCard';

const meta = {
  component: ColorCard,
  args: {
    tone: 'blue',
    icon: 'campaign',
    title: 'Share your opportunities',
    body: 'Where students are already searching.',
  },
  decorators: [
    (Story) => (
      <ul>
        <Story />
      </ul>
    ),
  ],
} satisfies Meta<typeof ColorCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Blue: Story = {};
export const Mint: Story = { args: { tone: 'mint', eyebrow: 'For mentors' } };
export const Navy: Story = { args: { tone: 'navy' } };
export const Outline: Story = { args: { tone: 'outline', eyebrow: 'For partners' } };
