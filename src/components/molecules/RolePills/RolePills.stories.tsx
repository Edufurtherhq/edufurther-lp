import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { RolePills } from './RolePills';

const meta = {
  component: RolePills,
  args: { label: 'Choose your page', active: 'home' },
} satisfies Meta<typeof RolePills>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Active: Story = { args: { active: 'mentor' } };
export const Dark: Story = {
  args: { tone: 'dark', active: 'mentee' },
  globals: { backgrounds: { value: 'navy' } },
};
