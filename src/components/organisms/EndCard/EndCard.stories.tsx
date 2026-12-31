import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from '@/components/atoms/Button/Button';
import { EndCard } from './EndCard';

const meta = {
  component: EndCard,
  parameters: { layout: 'fullscreen' },
  args: {
    title: ['Take the next step', { text: 'today.', tone: 'mint' }],
    lead: 'One line on why.',
    backdrop: null,
    children: (
      <Button variant="primary-on-dark" href="#start">
        Start
      </Button>
    ),
  },
} satisfies Meta<typeof EndCard>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
