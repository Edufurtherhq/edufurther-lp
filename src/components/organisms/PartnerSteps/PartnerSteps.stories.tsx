import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { PartnerSteps } from './PartnerSteps';

const meta = {
  component: PartnerSteps,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PartnerSteps>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
