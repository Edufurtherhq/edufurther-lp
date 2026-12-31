import { cx } from '@/lib/utils/cx';
import { Icon } from '../Icon/Icon';
import styles from './TickBox.module.css';

/**
 * A box in a drawn list, ticked. `className` can set `--done`, from 0 for empty to 1, and
 * how it looks while empty: `--tick-line` and `--tick-ground`.
 */
export function TickBox({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cx(styles.box, className)}>
      <Icon name="check" size={16} className={styles.check} />
    </span>
  );
}
