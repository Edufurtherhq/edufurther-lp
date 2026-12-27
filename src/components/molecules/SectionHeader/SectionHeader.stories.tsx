import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SectionHeader } from './SectionHeader';

const meta = {
  component: SectionHeader,
  args: { title: ['Different journeys.', { text: 'Shared experiences.', tone: 'action' }] },
} satisfies Meta<typeof SectionHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Full: Story = {
  args: { eyebrow: 'The community', lead: 'Every mentor has a story.', align: 'center' },
};
export const Dark: Story = {
  args: {
    tone: 'dark',
    eyebrow: 'Straight from mentees',
    title: ['What they said', { text: 'after the call.', tone: 'mint' }],
    lead: 'In their own words.',
  },
  globals: { backgrounds: { value: 'navy' } },
};
export const Muted: Story = {
  args: { title: ['Ambition is easy.', { text: 'Knowing what to do next?', tone: 'muted' }] },
};
