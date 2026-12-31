import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors } from '@/test/people';
import { BringAnything } from './BringAnything';

const meta = { component: BringAnything, args: { mentors } } satisfies Meta<typeof BringAnything>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
