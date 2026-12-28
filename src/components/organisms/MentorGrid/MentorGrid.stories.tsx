import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors } from '@/test/people';
import { MentorGrid } from './MentorGrid';

const meta = { component: MentorGrid, args: { mentors } } satisfies Meta<typeof MentorGrid>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
