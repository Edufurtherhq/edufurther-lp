import { cx } from '@/lib/utils/cx';
import styles from './LiveDot.module.css';

type LiveDotProps = {
  /** Without one, the colour of the words beside it. */
  tone?: 'green';
  /** A smaller dot that never pulses. */
  still?: boolean;
};

/** The "happening now" dot. It pulses twice, then rests. Decorative: the words beside it carry the meaning. */
export function LiveDot({ tone, still }: LiveDotProps) {
  return (
    <span
      className={cx(styles.dot, tone && styles[tone], still && styles.still)}
      aria-hidden="true"
    >
      {!still && <span className={cx(styles.ring, 'motion-ping')} />}
    </span>
  );
}
