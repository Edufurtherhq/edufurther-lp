import { InView } from '@/components/atoms/InView/InView';
import styles from './Wordmark.module.css';

/** The name in outline. It draws itself each time it scrolls into view, then rests. */
export function Wordmark() {
  return (
    <div aria-hidden="true">
      <InView className={styles.word}>
        <svg viewBox="0 0 1200 250" preserveAspectRatio="xMidYMin meet" className={styles.svg}>
          <text
            x="600"
            y="236"
            fontSize="292"
            textAnchor="middle"
            textLength="1180"
            lengthAdjust="spacingAndGlyphs"
            className={styles.text}
          >
            EduFurther
          </text>
        </svg>
      </InView>
    </div>
  );
}
