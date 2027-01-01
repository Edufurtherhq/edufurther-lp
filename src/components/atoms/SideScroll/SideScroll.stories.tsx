import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SideScroll } from './SideScroll';

const meta = {
  component: SideScroll,
  args: { label: 'Wide words', children: null },
} satisfies Meta<typeof SideScroll>;
export default meta;
type Story = StoryObj<typeof meta>;

const line = (width: number) => <p style={{ width }}>As wide as it needs to be, and no wider.</p>;

export const Scrolls: Story = { args: { children: line(2000) } };
export const Fits: Story = { args: { children: line(200) } };
