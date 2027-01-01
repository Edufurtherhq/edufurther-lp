import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors, schools, stories } from '@/test/people';
import { GoodCompany } from './GoodCompany';

const meta = {
  component: GoodCompany,
  parameters: { layout: 'fullscreen' },
  args: { listed: mentors, mentors: stories, schools },
} satisfies Meta<typeof GoodCompany>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithInvite: Story = { args: { invite: 'https://edufurther.org' } };
/** The mentors could not be read: what three of them say still stands. */
export const QuotesAlone: Story = { args: { listed: [], mentors: [], schools: [] } };
