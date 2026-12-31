import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Logo } from './Logo';

const meta = { component: Logo, args: { height: 32 } } satisfies Meta<typeof Logo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Mark: Story = { args: { mark: true } };
export const Inverse: Story = {
  args: { tone: 'inverse' },
  globals: { backgrounds: { value: 'navy' } },
};
