import type { ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import styles from './Turns.module.css';

type TurnsProps = {
  /** Four, which is as many as motion-step stops at. */
  items: readonly ReactNode[];
  /** How many are in view at once. */
  inView?: number;
  /** Sets --turn-h, the height of one, and can set --turns-h, of the window, --turn-gap and --turn-pad. */
  className?: string;
};

/** A few things in a window, moving up one at a time. It only moves inside a Looping. */
export function Turns({ items, inView = 1, className }: TurnsProps) {
  return (
    <div className={cx(styles.window, className)}>
      <div className={cx('motion-loop motion-step', styles.list)}>
        {/* The first ones again, so it goes round without a jump. */}
        {[...items, ...items.slice(0, inView)].map((item, i) => (
          <div key={i} className={styles.item}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
