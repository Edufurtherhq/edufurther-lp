import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { stories } from '@/test/people';
import { MentorRow } from './MentorRow';

const meta = { component: MentorRow, args: { mentors: stories } } satisfies Meta<typeof MentorRow>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
