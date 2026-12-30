import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CountUp } from './CountUp';

const meta = { component: CountUp, args: { value: 1000, suffix: '+' } } satisfies Meta<
  typeof CountUp
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Whole: Story = {};
export const Decimal: Story = { args: { value: 4.7, decimals: 1, suffix: '' } };
export const Later: Story = { args: { delay: 0.5 } };
