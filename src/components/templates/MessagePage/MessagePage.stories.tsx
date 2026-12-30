import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from '@/components/atoms/Button/Button';
import { MessagePage } from './MessagePage';

const meta = {
  component: MessagePage,
  parameters: { layout: 'fullscreen' },
  args: {
    active: 'home',
    title: 'We can’t find that page',
    lead: 'It may have moved, or the address may have a typo.',
    children: <Button href="/">Go to Home</Button>,
  },
} satisfies Meta<typeof MessagePage>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
