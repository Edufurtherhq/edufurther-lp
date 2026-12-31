import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Pointer } from './Pointer';

const meta = { component: Pointer } satisfies Meta<typeof Pointer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
