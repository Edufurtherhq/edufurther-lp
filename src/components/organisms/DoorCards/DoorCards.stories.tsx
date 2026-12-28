import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { DOORS } from '@/content/home';
import { DoorCards } from './DoorCards';

const meta = { component: DoorCards, args: { doors: DOORS } } satisfies Meta<typeof DoorCards>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
