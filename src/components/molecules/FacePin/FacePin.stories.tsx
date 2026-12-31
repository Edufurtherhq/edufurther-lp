import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { amaka } from '@/test/people';
import { FacePin } from './FacePin';

const meta = {
  component: FacePin,
  args: { photo: amaka.photo, initials: amaka.initials, size: 52, children: 'United Kingdom' },
} satisfies Meta<typeof FacePin>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Caption: Story = { args: { photo: null, labelSize: 'sm' } };
