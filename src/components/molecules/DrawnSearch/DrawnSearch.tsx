import { Icon } from '@/components/atoms/Icon/Icon';
import { cx } from '@/lib/utils/cx';
import type { ReactNode } from 'react';
import styles from './DrawnSearch.module.css';

type DrawnSearchProps = {
  /** Not being typed in: a grey line around it, not a blue one. */
  quiet?: boolean;
  /** In a list's corner, with a small glass. */
  small?: boolean;
  /** Typed over and over in a Looping, with a caret: `className` animates `--typed`, 0% to 100%. */
  caret?: boolean;
  /** Can set `--search-pad`, `--search-radius` and `--search-text`. */
  className?: string;
  /** What is typed. */
  children: ReactNode;
};

/** A search box in a drawn scene. A picture, not a field: put it in something aria-hidden. */
export function DrawnSearch({ quiet, small, caret, className, children }: DrawnSearchProps) {
  return (
    <span
      className={cx(
        caret && 'motion-loop',
        styles.search,
        quiet && styles.quiet,
        small && styles.small,
        className,
      )}
    >
      <Icon name="search" size={small ? 16 : 22} className={styles.glass} />
      <span className={cx(styles.query, caret && styles.caret)}>{children}</span>
    </span>
  );
}
