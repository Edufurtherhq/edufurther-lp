import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { MenteeSteps } from './MenteeSteps';

const meta = { component: MenteeSteps, args: { mentors: [] } } satisfies Meta<typeof MenteeSteps>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
