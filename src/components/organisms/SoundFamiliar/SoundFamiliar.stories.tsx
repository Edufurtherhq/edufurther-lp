import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SoundFamiliar } from './SoundFamiliar';

const meta = {
  component: SoundFamiliar,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SoundFamiliar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
