import { CountUp } from '@/components/atoms/CountUp/CountUp';
import { Star } from '@/components/atoms/Star/Star';
import type { Figure } from '@/lib/format';
import { cx } from '@/lib/utils/cx';
import styles from './StatTile.module.css';

export type StatTileProps = {
  figure: Figure;
  label: string;
  /** What the number counts, in a line under it. */
  source?: string;
  star?: boolean;
  /** plain: on a colour, under a line. card: a white card. */
  variant?: 'plain' | 'card';
  /** Seconds before it starts counting. */
  delay?: number;
};

export function StatTile({ figure, label, source, star, variant = 'plain', delay }: StatTileProps) {
  return (
    <div className={cx(styles.tile, styles[variant])}>
      <p className={styles.number}>
        <CountUp {...figure} delay={delay} />
        {star && <Star size="text" className={styles.star} />}
      </p>
      <p className={styles.label}>{label}</p>
      {source && <p className={styles.source}>{source}</p>}
    </div>
  );
}
