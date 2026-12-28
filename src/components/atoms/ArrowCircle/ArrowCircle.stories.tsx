import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ArrowCircle } from './ArrowCircle';

const meta = { component: ArrowCircle } satisfies Meta<typeof ArrowCircle>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
