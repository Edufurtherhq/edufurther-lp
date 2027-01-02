import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FAQS } from '@/content/faq';
import { Faq } from './Faq';

const meta = {
  component: Faq,
  parameters: { layout: 'fullscreen' },
  args: { page: 'mentee', ...FAQS.mentee },
} satisfies Meta<typeof Faq>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Mentees: Story = {};
export const Mentors: Story = { args: { page: 'mentor', ...FAQS.mentor } };
