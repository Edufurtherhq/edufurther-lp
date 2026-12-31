import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors, siteStats } from '@/test/people';
import { PartnerHero } from './PartnerHero';

const meta = {
  component: PartnerHero,
  parameters: { layout: 'fullscreen' },
  args: { mentors, stats: siteStats },
} satisfies Meta<typeof PartnerHero>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Nothing could be read. */
export const NothingToRead: Story = { args: { mentors: [], stats: null } };
