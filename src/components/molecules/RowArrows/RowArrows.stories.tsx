import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { RowArrows } from './RowArrows';

const meta = {
  component: RowArrows,
  args: { rowId: 'row', label: 'numbers' },
  render: (args) => (
    <>
      <RowArrows {...args} />
      <ul id="row" style={{ display: 'flex', overflowX: 'auto' }}>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <li key={n} style={{ flex: '0 0 300px' }}>
            <a href="#row">{n}</a>
          </li>
        ))}
      </ul>
    </>
  ),
} satisfies Meta<typeof RowArrows>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
