import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Avatar } from './Avatar';

const meta = { component: Avatar, args: { initials: 'AO', alt: 'Amaka O.' } } satisfies Meta<
  typeof Avatar
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {};
export const Photo: Story = { args: { src: '/brand/edufurther-logo-630.png' } };
export const BrokenPhoto: Story = { args: { src: '/missing.png' } };
export const Large: Story = { args: { size: 104 } };
export const Blue: Story = { args: { tone: 'blue', size: 72 } };
