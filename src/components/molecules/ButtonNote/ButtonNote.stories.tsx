import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from '@/components/atoms/Button/Button';
import { ButtonNote } from './ButtonNote';

const meta = {
  component: ButtonNote,
  args: { note: 'Takes under a minute', children: <Button href="#">Sign up for free</Button> },
} satisfies Meta<typeof ButtonNote>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Centered: Story = {
  args: { align: 'center', tone: 'dark' },
  globals: { backgrounds: { value: 'navy' } },
};
