import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Chip } from './Chip';

const meta = { component: Chip, args: { tone: 'blue', children: 'Scholarships' } } satisfies Meta<
  typeof Chip
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Blue: Story = {};
export const Dark: Story = { args: { tone: 'dark' } };
export const DarkWithIcon: Story = {
  args: { tone: 'dark', size: 'lg', icon: 'record_voice_over', children: 'Coaching' },
};
export const Bright: Story = { args: { tone: 'bright', icon: 'diversity_3' } };
export const MintOnNavy: Story = { args: { tone: 'mint-on-navy' } };
export const WithIcon: Story = { args: { icon: 'school' } };
export const Quiet: Story = { args: { tone: 'quiet', children: '+2 more' } };
export const Soft: Story = { args: { tone: 'soft', icon: 'forum' } };
export const Photo: Story = { args: { tone: 'photo', icon: 'location_on', children: 'Ireland' } };
export const Alert: Story = { args: { tone: 'alert', dot: true, children: 'Free intro call' } };
export const Alarm: Story = {
  args: { tone: 'alarm', icon: 'tab', children: '47 tabs open' },
  globals: { backgrounds: { value: 'navy' } },
};
export const WhiteSmall: Story = { args: { tone: 'white', size: 'sm' } };
export const Outline: Story = { args: { tone: 'outline' } };
export const OnDark: Story = {
  args: { tone: 'on-dark', icon: 'school' },
  globals: { backgrounds: { value: 'navy' } },
};
export const Soon: Story = { args: { tone: 'soon', children: 'Coming soon' } };
export const Mint: Story = { args: { tone: 'mint' }, globals: { backgrounds: { value: 'navy' } } };
export const SoonOnDark: Story = {
  args: { tone: 'soon-on-dark', children: 'Coming soon' },
  globals: { backgrounds: { value: 'navy' } },
};
export const SoonOnBlue: Story = {
  args: { tone: 'soon-on-blue', children: 'Coming soon' },
  globals: { backgrounds: { value: 'action' } },
};
export const Available: Story = {
  args: { tone: 'available', children: 'Available' },
  globals: { backgrounds: { value: 'navy' } },
};
export const Live: Story = {
  args: { tone: 'live', children: 'Live' },
  globals: { backgrounds: { value: 'navy' } },
};
