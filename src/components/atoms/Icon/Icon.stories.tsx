import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Icon } from './Icon';
import { ICON_NAMES } from './iconNames';

const meta = { component: Icon, args: { name: 'school' } } satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Decorative: Story = {};
export const Filled: Story = { args: { filled: true, size: 32 } };
export const Labelled: Story = { args: { name: 'help', label: 'Help' } };
export const AllGlyphs: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
      {ICON_NAMES.map((name) => (
        <Icon key={name} {...args} name={name} />
      ))}
    </div>
  ),
};
