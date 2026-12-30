import type { CSSProperties } from 'react';
import styles from './Star.module.css';

/** px, or as tall as the capitals of the text it follows. */
export type StarSize = 12 | 14 | 16 | 20 | 32 | 'text';

type StarProps = {
  size?: StarSize;
};

/**
 * The rating star this site's design draws. Always decorative: the rating
 * it belongs to carries the accessible text.
 */
export function Star({ size = 14 }: StarProps) {
  const style = { '--star-size': size === 'text' ? '0.6em' : `${size}px` } as CSSProperties;
  return (
    <svg className={styles.star} style={style} viewBox="0 0 24 24" aria-hidden focusable="false">
      <path
        fill="currentColor"
        d="M12 2.5l2.95 6.18 6.8.86-5 4.7 1.28 6.73L12 17.7l-6.03 3.27 1.28-6.73-5-4.7 6.8-.86z"
      />
    </svg>
  );
}
