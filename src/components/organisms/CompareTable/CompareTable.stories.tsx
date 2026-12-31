import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors } from '@/test/people';
import { CompareTable } from './CompareTable';

const meta = {
  component: CompareTable,
  parameters: { layout: 'fullscreen' },
  args: { mentors },
} satisfies Meta<typeof CompareTable>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
