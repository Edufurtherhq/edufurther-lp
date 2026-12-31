import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AppWindow } from './AppWindow';

const meta = {
  component: AppWindow,
  args: { address: 'app.edufurther.org', children: <div style={{ height: 240 }} /> },
} satisfies Meta<typeof AppWindow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Tabs: Story = {
  args: {
    address: undefined,
    tabs: ['Fully funded masters 2027', 'IELTS 7.0 or 7.5?', 'GRE waivers'],
  },
};
