import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FitList } from './FitList';

const meta = {
  component: FitList,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof FitList>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
