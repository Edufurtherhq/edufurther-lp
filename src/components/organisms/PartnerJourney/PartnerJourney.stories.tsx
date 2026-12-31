import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { PartnerJourney } from './PartnerJourney';

const meta = {
  component: PartnerJourney,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PartnerJourney>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
