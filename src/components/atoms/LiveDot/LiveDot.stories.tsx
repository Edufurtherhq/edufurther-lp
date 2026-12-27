import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { LiveDot } from './LiveDot';

const meta = { component: LiveDot, args: {} } satisfies Meta<typeof LiveDot>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Green: Story = {};
export const Mint: Story = { args: { tone: 'mint' }, globals: { backgrounds: { value: 'navy' } } };
