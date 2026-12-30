import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { LiveDot } from '../LiveDot/LiveDot';
import { Looping } from './Looping';

const meta = {
  component: Looping,
  args: {
    label: 'Example',
    style: { position: 'relative', width: 240, height: 120 },
    children: <LiveDot />,
  },
} satisfies Meta<typeof Looping>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
