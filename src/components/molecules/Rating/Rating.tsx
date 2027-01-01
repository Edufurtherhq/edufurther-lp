import { Star, type StarSize } from '@/components/atoms/Star/Star';
import { formatNumber } from '@/lib/format';
import styles from './Rating.module.css';

type RatingProps = {
  /** Out of 5. Null when nobody has reviewed them yet. */
  value: number | null;
  size?: StarSize;
  /** In a line of text, with this word before it and the star after. */
  said?: 'Rated' | 'rated';
  /** The star after the number, where the number is the big thing. */
  starAfter?: boolean;
};

export function Rating({ value, size = 14, said, starAfter = Boolean(said) }: RatingProps) {
  if (value === null) return <span className={styles.rating}>New</span>;
  const shown = formatNumber(value, 1);
  return (
    <span className={styles.rating}>
      {!starAfter && <Star size={size} />}
      <span aria-hidden="true">
        {said} {shown}
      </span>
      {starAfter && <Star size={size} />}
      <span className="sr-only">
        {said ?? 'Rated'} {shown} out of 5
      </span>
    </span>
  );
}
