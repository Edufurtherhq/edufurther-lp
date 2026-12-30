import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Star } from './Star';

const meta = { component: Star, args: { size: 32 } } satisfies Meta<typeof Star>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Large: Story = {};
export const Small: Story = { args: { size: 14 } };
export const Text: Story = { args: { size: 'text' } };
