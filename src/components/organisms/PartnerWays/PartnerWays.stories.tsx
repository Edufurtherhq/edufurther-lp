import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { PartnerWays } from './PartnerWays';

const meta = {
  component: PartnerWays,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PartnerWays>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
