import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { LegalTable } from './LegalTable';

const meta = {
  component: LegalTable,
  args: {
    caption: 'How long we keep data',
    head: ['Data', 'How long'],
    rows: [
      ['Payment records', 'Not kept by us'],
      ['AI monitoring logs', 'Up to 30 days'],
    ],
  },
} satisfies Meta<typeof LegalTable>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
