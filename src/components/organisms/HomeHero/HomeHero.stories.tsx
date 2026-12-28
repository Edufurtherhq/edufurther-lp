import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors, siteStats } from '@/test/people';
import { HomeHero } from './HomeHero';

const meta = {
  component: HomeHero,
  parameters: { layout: 'fullscreen' },
  args: {
    stats: siteStats,
    faces: mentors.map((m) => ({ id: m.handle, initials: m.initials, src: m.photo })),
    travellers: mentors,
  },
} satisfies Meta<typeof HomeHero>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** The numbers are under their minimums. */
export const SmallNumbers: Story = { args: { stats: null } };
/** The backend could not be read. */
export const Bare: Story = { args: { stats: null, faces: [], travellers: [] } };
