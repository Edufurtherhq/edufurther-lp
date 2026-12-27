import { cx } from '@/lib/utils/cx';
import styles from './LiveDot.module.css';

/** The pulsing "happening now" dot. Decorative: the words beside it carry the meaning. */
export function LiveDot({ tone = 'green' }: { tone?: 'green' | 'mint' }) {
  return (
    <span className={cx(styles.dot, styles[tone])} aria-hidden="true">
      <span className={cx(styles.ring, 'motion-ping')} />
    </span>
  );
}
