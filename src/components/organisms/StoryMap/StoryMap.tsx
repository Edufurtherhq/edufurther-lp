import { useId } from 'react';
import { AnimatedText } from '@/components/atoms/AnimatedText/AnimatedText';
import { Logo } from '@/components/atoms/Logo/Logo';
import { cx } from '@/lib/utils/cx';
import styles from './StoryMap.module.css';

/** Each starts a new line. */
const LINES = [
  'The program you almost didn’t apply to. The scholarship essay you rewrote nine times. The visa interview you over-prepared for.',
  'To you, it’s history.',
  'To someone a step behind you,',
] as const;

/** What a mentor already knows, in words that darken as they are read. */
export function StoryMap() {
  const id = useId();
  return (
    <section aria-labelledby={id} className={styles.section}>
      <div className={cx('site-wrap', styles.words)}>
        <h2 id={id} className={cx('eyebrow', styles.title)}>
          <Logo mark height={18} alt="" />
          Your story is the map
        </h2>
        <p className={styles.story}>
          {LINES.map((line, i) => (
            <span key={line} className={i < LINES.length - 1 ? styles.line : undefined}>
              <AnimatedText text={line} motion="lit" before={LINES.slice(0, i).join(' ')} />{' '}
            </span>
          ))}
          <span className={styles.key}>
            <AnimatedText text="it’s the map." motion="lit" before={LINES.join(' ')} />
          </span>
        </p>
      </div>
    </section>
  );
}
