import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ZoomStage } from './ZoomStage';

const meta = { component: ZoomStage } satisfies Meta<typeof ZoomStage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
