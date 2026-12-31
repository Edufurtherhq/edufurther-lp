import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { StoryMap } from './StoryMap';

const meta = {
  component: StoryMap,
  parameters: { layout: 'fullscreen' },
  // The page goes on below it: without that, nobody could scroll far enough to light the last words.
  decorators: [(Story) => <div style={{ paddingBottom: '60vh' }}>{Story()}</div>],
} satisfies Meta<typeof StoryMap>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
