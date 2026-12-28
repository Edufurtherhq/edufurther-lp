import { Star, type StarSize } from '@/components/atoms/Star/Star';
import { formatNumber } from '@/lib/format';
import styles from './Rating.module.css';

type RatingProps = {
  /** Out of 5. Null when nobody has reviewed them yet. */
  value: number | null;
  size?: StarSize;
};

export function Rating({ value, size = 14 }: RatingProps) {
  if (value === null) return <span className={styles.rating}>New</span>;
  const shown = formatNumber(value, 1);
  return (
    <span className={styles.rating}>
      <Star size={size} className={styles.star} />
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">Rated {shown} out of 5</span>
    </span>
  );
}
