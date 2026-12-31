import { Chip } from '@/components/atoms/Chip/Chip';
import type { Review } from '@/lib/backend';
import { mentoredBy } from '@/lib/mentors';
import styles from './ReviewCard.module.css';

/** What a mentee wrote after a call. Drawn for navy grounds. */
export function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className={styles.card}>
      {review.topic && <Chip tone="mint">{review.topic}</Chip>}
      <blockquote className={styles.quote}>
        <p className={styles.words}>“{review.quote}”</p>
      </blockquote>
      <figcaption className={styles.who}>
        <span className={styles.author}>{review.author}</span>
        <span className={styles.mentor}>{mentoredBy(review)}</span>
      </figcaption>
    </figure>
  );
}
