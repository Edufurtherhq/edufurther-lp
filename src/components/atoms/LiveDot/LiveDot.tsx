import { cx } from '@/lib/utils/cx';
import styles from './LiveDot.module.css';

/** The "happening now" dot. It pulses twice when seen, then rests. Decorative: the words beside it carry the meaning. */
export function LiveDot({ tone = 'green' }: { tone?: 'green' | 'mint' }) {
  return (
    <span className={cx(styles.dot, styles[tone])} aria-hidden="true">
      <span className={cx(styles.ring, 'motion-ping')} />
    </span>
  );
}
