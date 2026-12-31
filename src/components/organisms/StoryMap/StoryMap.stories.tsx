import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { StoryMap } from './StoryMap';

const meta = {
  component: StoryMap,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof StoryMap>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
