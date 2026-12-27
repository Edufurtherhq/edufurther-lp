import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Marquee } from './Marquee';

const schools = ['Alder University', 'Birch College', 'Cedar Institute', 'Dogwood School'];

const meta = {
  component: Marquee,
  args: {
    label: 'Schools our mentors study at',
    children: schools.map((s) => <span key={s}>{s}</span>),
  },
} satisfies Meta<typeof Marquee>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Reversed: Story = { args: { reverse: true, speed: 80 } };
export const Wide: Story = { args: { gap: 'xl' } };
export const NoFade: Story = { args: { fade: false } };
