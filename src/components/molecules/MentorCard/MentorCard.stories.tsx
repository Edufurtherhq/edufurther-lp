import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors, stories } from '@/test/people';
import { MentorCard } from './MentorCard';
import styles from './MentorCard.stories.module.css';

const meta: Meta<typeof MentorCard> = { component: MentorCard };
export default meta;

/** With everything, with a long name, no photo, and next to nothing filled in. */
export const Story: StoryObj = {
  render: () => (
    <div className={styles.two}>
      {stories.map((m) => (
        <MentorCard key={m.handle} mentor={m} variant="story" />
      ))}
    </div>
  ),
};
export const Compact: StoryObj = {
  render: () => (
    <div className={styles.six}>
      {mentors.map((m) => (
        <MentorCard key={m.handle} mentor={m} variant="compact" />
      ))}
    </div>
  ),
};
