import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { StatTile } from './StatTile';

const meta = {
  component: StatTile,
  args: { figure: { value: 1000, decimals: 0, suffix: '+' }, label: 'community members' },
} satisfies Meta<typeof StatTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = { globals: { backgrounds: { value: 'action' } } };
export const Card: Story = {
  args: { variant: 'card', source: 'Students and mentors with an account' },
};
export const RatingCard: Story = {
  args: {
    variant: 'card',
    figure: { value: 4.7, decimals: 1, suffix: '' },
    label: 'average rating',
    star: true,
  },
};
