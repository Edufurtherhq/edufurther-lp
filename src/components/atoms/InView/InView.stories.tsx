import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { InView } from './InView';

const meta = {
  component: InView,
  args: { once: true, children: <p className="motion-rise">Rises when seen</p> },
} satisfies Meta<typeof InView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Reveal: Story = {};
export const FurtherDown: Story = {
  decorators: [
    (S) => (
      <div style={{ paddingTop: '120vh' }}>
        <S />
      </div>
    ),
  ],
};
