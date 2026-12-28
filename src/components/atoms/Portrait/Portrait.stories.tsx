import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { amaka } from '@/test/people';
import { Portrait } from './Portrait';
import styles from './Portrait.stories.module.css';

const meta = {
  component: Portrait,
  args: { src: amaka.photo, initials: amaka.initials, sizes: '240px', className: styles.shape },
} satisfies Meta<typeof Portrait>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Photo: Story = {};
export const Focus: Story = { args: { focus: { x: 0.2, y: 0 } } };
export const Initials: Story = { args: { src: null } };
export const BrokenPhoto: Story = { args: { src: '/missing.png' } };
