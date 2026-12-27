import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Chip } from './Chip';

const meta = { component: Chip, args: { tone: 'blue', children: 'Scholarships' } } satisfies Meta<
  typeof Chip
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Blue: Story = {};
export const Dark: Story = { args: { tone: 'dark' } };
export const WithIcon: Story = { args: { icon: 'school' } };
export const Soon: Story = { args: { tone: 'soon', children: 'Coming soon' } };
export const Mint: Story = { args: { tone: 'mint' }, globals: { backgrounds: { value: 'navy' } } };
export const SoonOnDark: Story = {
  args: { tone: 'soon-on-dark', children: 'Coming soon' },
  globals: { backgrounds: { value: 'navy' } },
};
export const Live: Story = {
  args: { tone: 'live', children: 'Live' },
  globals: { backgrounds: { value: 'navy' } },
};
