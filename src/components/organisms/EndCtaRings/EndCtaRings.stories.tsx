import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { EndCtaRings } from './EndCtaRings';

const meta = {
  component: EndCtaRings,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof EndCtaRings>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
