import type { CSSProperties, ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import styles from './MarqueeTrack.module.css';

type MarqueeTrackProps = {
  /** Seconds for one full pass. */
  speed: number;
  reverse?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * One set of things passing by without end. Put it in something that clips it, inside a
 * Looping. `--marquee-gap` sets the space between them, and from the last to the first.
 */
export function MarqueeTrack({ speed, reverse, className, children }: MarqueeTrackProps) {
  return (
    <div
      className={cx(
        'motion-loop motion-marquee',
        styles.track,
        reverse && styles.reverse,
        className,
      )}
      style={{ '--motion-speed': `${speed}s` } as CSSProperties}
    >
      <div className={styles.set}>{children}</div>
      {/* The same again, so the loop has no gap. */}
      <div className={cx(styles.set, styles.copy)} aria-hidden="true" inert>
        {children}
      </div>
    </div>
  );
}
