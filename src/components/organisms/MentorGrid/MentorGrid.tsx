import { MentorCard } from '@/components/molecules/MentorCard/MentorCard';
import type { Mentor } from '@/lib/backend';
import styles from './MentorGrid.module.css';

/** A few mentors, large, every other card a step down. */
export function MentorGrid({ mentors }: { mentors: readonly Mentor[] }) {
  return (
    <ul className={styles.grid}>
      {mentors.slice(0, 4).map((mentor) => (
        <li key={mentor.handle}>
          <MentorCard mentor={mentor} />
        </li>
      ))}
    </ul>
  );
}
