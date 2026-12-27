import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Nav } from './Nav';

const meta = {
  component: Nav,
  parameters: { layout: 'fullscreen' },
  args: { active: 'home' },
} satisfies Meta<typeof Nav>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = {};
export const Mentee: Story = { args: { active: 'mentee' } };
export const Mentor: Story = { args: { active: 'mentor' } };
export const Partner: Story = { args: { active: 'partner' } };
