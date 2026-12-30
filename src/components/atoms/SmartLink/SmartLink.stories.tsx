import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SmartLink } from './SmartLink';

const meta = {
  component: SmartLink,
  args: { href: 'https://www.linkedin.com/company/edufurther', children: 'LinkedIn' },
} satisfies Meta<typeof SmartLink>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Outside: Story = {};
export const OwnPage: Story = { args: { href: '/mentees', children: 'Mentees' } };
