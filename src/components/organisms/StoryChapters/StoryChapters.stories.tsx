import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { StoryChapters } from './StoryChapters';

const meta = {
  component: StoryChapters,
  globals: { backgrounds: { value: 'navy' } },
  decorators: [
    (S) => (
      <div style={{ color: 'var(--white)' }}>
        <S />
      </div>
    ),
  ],
} satisfies Meta<typeof StoryChapters>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
