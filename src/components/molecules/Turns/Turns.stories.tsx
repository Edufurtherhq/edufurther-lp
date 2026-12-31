import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Looping } from '@/components/atoms/Looping/Looping';
import { Turns } from './Turns';

const meta = {
  component: Turns,
  args: { items: ['First', 'Second', 'Third', 'Fourth'] },
  decorators: [
    (Story) => (
      <Looping label="List" style={{ '--turn-h': '48px', position: 'relative' } as object}>
        <Story />
      </Looping>
    ),
  ],
} satisfies Meta<typeof Turns>;
export default meta;
type Story = StoryObj<typeof meta>;

export const One: Story = {};
