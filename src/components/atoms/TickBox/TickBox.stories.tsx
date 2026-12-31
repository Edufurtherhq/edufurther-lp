import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TickBox } from './TickBox';

const meta = { component: TickBox, args: {} } satisfies Meta<typeof TickBox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
