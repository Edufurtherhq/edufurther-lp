import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AvatarStack } from './AvatarStack';

const people = [
  { id: '1', initials: 'AO' },
  { id: '2', initials: 'TF' },
  { id: '3', initials: 'KM' },
  { id: '4', initials: 'ZB' },
  { id: '5', initials: 'LN' },
];

const meta = { component: AvatarStack, args: { people } } satisfies Meta<typeof AvatarStack>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OnWhite: Story = {};
export const OnNavy: Story = {
  args: { ring: 'navy', size: 44 },
  globals: { backgrounds: { value: 'navy' } },
};
export const Fewer: Story = { args: { max: 2 } };
