import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from '@/components/atoms/Button/Button';
import { mentors, siteStats } from '@/test/people';
import { SplitHero } from './SplitHero';

const meta = {
  component: SplitHero,
  parameters: { layout: 'fullscreen' },
  args: {
    title: ['Your next great applicant is already', { text: 'getting ready.', tone: 'action' }],
    lead: 'With mentors who’ve made the journey.',
    stats: siteStats,
    mentors,
    buttons: <Button size="pill">Partner with us</Button>,
    note: 'No account needed.',
    children: 'A picture',
  },
} satisfies Meta<typeof SplitHero>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
