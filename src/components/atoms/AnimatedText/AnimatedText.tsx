import { motionDelay, WORD_STEP } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './AnimatedText.module.css';

type AnimatedTextProps = {
  text: string;
  /** word: each word blurs in. char: typed, letter by letter. */
  by: 'word' | 'char';
  /** Seconds before the first one, and between each. */
  delay?: number;
  step?: number;
  /** A blinking caret after typed text. */
  caret?: boolean;
};

/**
 * Text that arrives piece by piece. Screen readers get the sentence once, whole;
 * the moving pieces are hidden from them.
 */
export function AnimatedText({
  text,
  by,
  delay = 0,
  step = by === 'word' ? WORD_STEP : 0.045,
  caret,
}: AnimatedTextProps) {
  const at = (i: number) => motionDelay(delay + i * step);
  const words = text.split(' ');
  // Where each word's first letter falls in the whole text, spaces counted.
  const starts = words.map((_, i) => words.slice(0, i).join(' ').length + (i > 0 ? 1 : 0));
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={i}>
            {i > 0 && ' '}
            {by === 'word' ? (
              <span className={cx(styles.piece, 'motion-word')} style={at(i)}>
                {word}
              </span>
            ) : (
              <span className={styles.piece}>
                {[...word].map((char, j) => (
                  <span key={j} className="motion-char" style={at((starts[i] ?? 0) + j)}>
                    {char}
                  </span>
                ))}
              </span>
            )}
          </span>
        ))}
        {/* It blinks once the typing is done, then rests. */}
        {caret && <span className={cx(styles.caret, 'motion-blink')} style={at(text.length)} />}
      </span>
    </>
  );
}
