import type { ReactNode } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { cx } from '@/lib/utils/cx';
import styles from './DrawnSearch.module.css';

type DrawnSearchProps = {
  /** Not being typed in: a grey line around it, not a blue one. */
  quiet?: boolean;
  /** Can set `--search-pad`, `--search-gap` and `--search-radius`. */
  className?: string;
  /** What is typed. */
  children: ReactNode;
};

/** A search box in a drawn scene. A picture, not a field: put it in something aria-hidden. */
export function DrawnSearch({ quiet, className, children }: DrawnSearchProps) {
  return (
    <span className={cx(styles.search, quiet && styles.quiet, className)}>
      <Icon name="search" size={22} className={styles.glass} />
      {children}
    </span>
  );
}
