import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ProblemBrowser } from './ProblemBrowser';

const meta = { component: ProblemBrowser } satisfies Meta<typeof ProblemBrowser>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
