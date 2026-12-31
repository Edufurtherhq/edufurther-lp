import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { siteStats } from '@/test/people';
import { ProofLine } from './ProofLine';

const meta = {
  component: ProofLine,
  args: { claim: '450+ sessions held', stats: siteStats },
} satisfies Meta<typeof ProofLine>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Both: Story = {};
export const RatingAlone: Story = { args: { claim: null } };
export const NothingToShow: Story = { args: { claim: null, stats: null } };
