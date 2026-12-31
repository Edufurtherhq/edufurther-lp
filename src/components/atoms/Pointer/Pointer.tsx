import { cx } from '@/lib/utils/cx';
import styles from './Pointer.module.css';

/** A mouse pointer in a drawn screen. `className` places and moves it. */
export const Pointer = ({ className }: { className?: string }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={cx('motion-loop', styles.pointer, className)}
  >
    <path d="M3 2l7 19 2.5-7.5L20 11z" />
  </svg>
);
