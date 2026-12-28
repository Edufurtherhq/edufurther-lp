import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { amaka, mentors } from '@/test/people';
import { MentorCard } from './MentorCard';
import styles from './MentorCard.stories.module.css';

const meta = { component: MentorCard, args: { mentor: amaka } } satisfies Meta<typeof MentorCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** With a photo, a long name, no photo, and next to nothing filled in. */
export const Feature: Story = {
  render: () => (
    <div className={styles.four}>
      {mentors.map((m) => (
        <MentorCard key={m.handle} mentor={m} />
      ))}
    </div>
  ),
};
export const Compact: Story = {
  render: () => (
    <div className={styles.six}>
      {mentors.map((m) => (
        <MentorCard key={m.handle} mentor={m} variant="compact" />
      ))}
    </div>
  ),
};
