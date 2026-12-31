import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { reviews } from '@/test/people';
import { PartnerVoice } from './PartnerVoice';

const meta = {
  component: PartnerVoice,
  parameters: { layout: 'fullscreen' },
  args: { reviews },
} satisfies Meta<typeof PartnerVoice>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
