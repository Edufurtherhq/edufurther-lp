import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { PartnerTalk } from './PartnerTalk';

const meta = {
  component: PartnerTalk,
  parameters: { layout: 'fullscreen' },
  args: { form: true },
} satisfies Meta<typeof PartnerTalk>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** While the form is switched off. */
export const ByEmail: Story = { args: { form: false } };
