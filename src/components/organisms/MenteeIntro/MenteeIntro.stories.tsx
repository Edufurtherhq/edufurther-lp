import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors, siteStats } from '@/test/people';
import { MenteeHero } from '../MenteeHero/MenteeHero';
import { MenteeIntro } from './MenteeIntro';

/** It plays once, then leaves the title behind it. Reload to see it again. */
const meta = {
  component: MenteeIntro,
  parameters: { layout: 'fullscreen' },
  render: () => (
    <>
      <MenteeIntro />
      <MenteeHero mentors={mentors} stats={siteStats} />
    </>
  ),
} satisfies Meta<typeof MenteeIntro>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
