import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '@/lib/utils/cx';
import styles from './ProgressTrack.module.css';

type ProgressTrackProps = {
  tone?: 'light' | 'dark';
  className?: string;
  /** What fills it: a motion class, and what to do at its end. Null: nothing yet. */
  bar: ComponentPropsWithoutRef<'span'> | null;
};

/** A thin line that fills from the left. Decorative: words nearby say how far along it is. */
export function ProgressTrack({ tone = 'light', className, bar }: ProgressTrackProps) {
  return (
    <span aria-hidden="true" className={cx(styles.track, styles[tone], className)}>
      {bar && <span {...bar} className={cx(styles.bar, bar.className)} />}
    </span>
  );
}
