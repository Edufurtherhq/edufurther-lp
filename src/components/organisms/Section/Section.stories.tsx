import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from '@/components/atoms/Button/Button';
import { Section } from './Section';

const meta = {
  component: Section,
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'The community',
    title: ['Different journeys.', { text: 'Shared experiences.', tone: 'action' }],
    lead: 'Every mentor has a story.',
    children: 'What the section holds.',
  },
} satisfies Meta<typeof Section>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Page: Story = {
  args: {
    aside: (
      <Button variant="dark" size="pill" href="/mentors">
        Meet our mentors
      </Button>
    ),
  },
};
export const Split: Story = { args: { ground: 'subtle', layout: 'split', eyebrow: undefined } };
export const Navy: Story = { args: { ground: 'navy', title: 'What they said after the call.' } };
export const NavyGrid: Story = { args: { ground: 'navy-grid' } };
export const Action: Story = {
  args: {
    ground: 'action',
    eyebrow: undefined,
    lead: undefined,
    title: ['A growing community with', { text: 'big conversations.', tone: 'mint' }],
  },
};
