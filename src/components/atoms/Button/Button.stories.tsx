import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from './Button';

const meta = { component: Button, args: { children: 'Find a mentor' } } satisfies Meta<
  typeof Button
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const SecondaryOutlined: Story = { args: { variant: 'secondary-outlined' } };
export const Quiet: Story = { args: { variant: 'quiet', size: 'sm' } };
export const Done: Story = { args: { variant: 'done', size: 'sm' } };
export const Text: Story = { args: { variant: 'text' } };
export const TextOnDark: Story = {
  args: { variant: 'text-on-dark', icon: 'arrow_forward' },
  globals: { backgrounds: { value: 'navy' } },
};
export const PrimaryOnDark: Story = {
  args: { variant: 'primary-on-dark' },
  globals: { backgrounds: { value: 'navy' } },
};
export const Dark: Story = { args: { variant: 'dark', size: 'pill' } };
export const White: Story = { args: { variant: 'white', size: 'pill' } };
export const Small: Story = { args: { size: 'sm' } };
export const Pill: Story = { args: { size: 'pill' } };
export const WithArrow: Story = { args: { size: 'pill', arrow: true } };
export const WithIcon: Story = { args: { icon: 'arrow_forward' } };
export const FullWidth: Story = { args: { fullWidth: true } };
export const Busy: Story = { args: { busy: true } };
export const Disabled: Story = { args: { disabled: true } };
export const OutlinedDisabled: Story = {
  args: { variant: 'secondary-outlined', disabled: true },
};
export const AsLink: Story = { args: { href: '/mentors' } };
