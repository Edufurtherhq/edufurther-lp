import { useId, type CSSProperties } from 'react';
import { Logo } from '@/components/atoms/Logo/Logo';
import { cx } from '@/lib/utils/cx';
import styles from './ZoomStage.module.css';

const TILES = Array.from({ length: 48 }, (_, i) => i);
const COLUMNS = 12;
/** Looks thrown, and is the same on the server and in the browser. 0 to 1. */
const scatter = (i: number) => ((i * 29 + 11) % TILES.length) / TILES.length;

/** How far through the scroll something starts and ends, in per cent. */
const during = (from: number, to: number) =>
  ({ '--from': `${from.toFixed(1)}%`, '--to': `${to.toFixed(1)}%` }) as CSSProperties;
const TILE_TAKES = 7;
/** The dark breaks up from the top down, and the next section fills in from the bottom up. */
const leaves = (i: number) => {
  const from = Math.floor(i / COLUMNS) * 1.6 + scatter(i) * 6;
  return during(from, from + TILE_TAKES);
};
const fills = (i: number) => {
  const from = 83 - Math.floor(i / COLUMNS) * 2.7 + scatter(i) * 9;
  return during(from, from + TILE_TAKES);
};
const WORDS = ['That’s', 'exactly', 'why', 'we', 'built'];
const arrives = (i: number) => during(14 + i * 3.2, 22 + i * 3.2);

/**
 * One line that lands word by word, then flies past as the page is scrolled. Only the scroll
 * moves it. With reduced motion, or in a browser without scroll timelines, it is a still band.
 */
export function ZoomStage() {
  const id = useId();
  return (
    <section aria-labelledby={id} className={styles.zoom}>
      <div className={styles.stage}>
        <div aria-hidden="true" className={styles.glow} />
        <div aria-hidden="true" className={cx(styles.tiles, styles.top)}>
          {TILES.map((i) => (
            <i key={i} style={leaves(i)} />
          ))}
        </div>
        <div aria-hidden="true" className={cx(styles.tiles, styles.bottom)}>
          {TILES.map((i) => (
            <i key={i} style={fills(i)} />
          ))}
        </div>
        <span className={styles.mark}>
          <Logo mark tone="inverse" height={52} alt="" />
        </span>
        <h2 id={id} className={styles.line}>
          {WORDS.map((word, i) => (
            <span key={word}>
              <span className={styles.word} style={arrives(i)}>
                {word}
              </span>{' '}
            </span>
          ))}
          <span className={cx(styles.word, styles.brand)} style={during(30, 40)}>
            EduFurther
            <svg
              aria-hidden="true"
              viewBox="0 0 300 24"
              preserveAspectRatio="none"
              className={styles.under}
            >
              <path d="M4 16 C 80 4, 190 4, 296 12" pathLength="1" />
            </svg>
          </span>
        </h2>
      </div>
    </section>
  );
}
