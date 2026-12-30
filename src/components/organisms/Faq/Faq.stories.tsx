import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FAQS } from '@/content/faq';
import { Faq } from './Faq';

const meta = {
  component: Faq,
  parameters: { layout: 'fullscreen' },
  args: { page: 'home', ...FAQS.home },
} satisfies Meta<typeof Faq>;
export default meta;
type Story = StoryObj<typeof meta>;

export const General: Story = {};
export const Mentees: Story = { args: { page: 'mentee', ...FAQS.mentee } };
export const Mentors: Story = { args: { page: 'mentor', ...FAQS.mentor } };
