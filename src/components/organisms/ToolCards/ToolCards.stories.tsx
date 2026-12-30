import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TOOLS } from '@/content/tools';
import { ToolCards } from './ToolCards';

const meta = {
  component: ToolCards,
  args: { tools: TOOLS, lead: 'Free tools to plan your applications.' },
} satisfies Meta<typeof ToolCards>;
export default meta;
type Story = StoryObj<typeof meta>;

export const AsTheyAre: Story = {};
export const Live: Story = {
  args: { tools: TOOLS.map((tool) => ({ ...tool, href: 'https://example.com' })) },
};
