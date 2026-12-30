import { Looping } from '@/components/atoms/Looping/Looping';
import { cx } from '@/lib/utils/cx';
import styles from './Wordmark.module.css';

/** The name in outline. It draws itself, then wipes away, over and over. */
export function Wordmark() {
  return (
    <Looping label="EduFurther name" className={styles.word}>
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 250"
        preserveAspectRatio="xMidYMin meet"
        className={styles.svg}
      >
        <text
          x="600"
          y="236"
          fontSize="292"
          textAnchor="middle"
          textLength="1180"
          lengthAdjust="spacingAndGlyphs"
          className={cx('motion-loop', styles.text)}
        >
          EduFurther
        </text>
      </svg>
    </Looping>
  );
}
