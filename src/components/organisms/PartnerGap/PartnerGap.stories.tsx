import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { PartnerGap } from './PartnerGap';

const meta = {
  component: PartnerGap,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PartnerGap>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
