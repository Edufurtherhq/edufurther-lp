import { cx } from '@/lib/utils/cx';
import { Icon } from '../Icon/Icon';
import styles from './ArrowCircle.module.css';

/** An arrow in a filled circle, inside a link. Its colours are --arrow-ground and --arrow. */
export function ArrowCircle({ className }: { className?: string }) {
  return (
    <span className={cx(styles.circle, className)}>
      <Icon name="arrow_forward" size={20} />
    </span>
  );
}
