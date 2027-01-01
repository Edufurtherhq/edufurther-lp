import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { IconTile } from './IconTile';

const meta = {
  component: IconTile,
  args: { name: 'school', size: 44, iconSize: 22 },
} satisfies Meta<typeof IconTile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Square: Story = {};
export const Action: Story = {
  args: { name: 'format_quote', size: 40, iconSize: 24, tone: 'action' },
};
export const Round: Story = { args: { name: 'check', size: 26, iconSize: 16, round: true } };
