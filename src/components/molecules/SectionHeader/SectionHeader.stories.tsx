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
export const LeadBeside: Story = {
  args: { eyebrow: 'The community', lead: 'Every mentor has a story.', leadAt: 'beside' },
};
export const LeadInColumn: Story = {
  args: { eyebrow: 'The community', lead: 'Every mentor has a story.', leadAt: 'column' },
};
export const PageTitle: Story = {
  args: {
    as: 'h1',
    title: ['Every journey abroad starts with', { text: 'one good conversation.', tone: 'action' }],
    lead: 'Find guidance, share experience and discover opportunities to move forward.',
  },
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
export const Chapter: Story = {
  args: {
    as: 'h3',
    tone: 'dark',
    jumpTarget: true,
    eyebrow: '02 · The noise',
    title: 'Then the noise begins.',
    lead: 'More information, less clarity.',
  },
  // On its own, without the h2 it sits under.
  parameters: { a11y: { config: { rules: [{ id: 'heading-order', enabled: false }] } } },
  globals: { backgrounds: { value: 'navy' } },
};
export const Muted: Story = {
  args: { title: ['Ambition is easy.', { text: 'Knowing what to do next?', tone: 'muted' }] },
};
/** Scroll it: the words darken one by one. */
export const LitByScrolling: Story = {
  args: {
    motion: 'lit',
    title: [
      'We connect ambitious students with people who can',
      { text: 'make it clearer.', tone: 'action' },
    ],
  },
};
