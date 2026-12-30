import { motionDelay, WORD_STEP } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './AnimatedText.module.css';

type AnimatedTextProps = {
  text: string;
  /** Seconds before the first word. */
  delay?: number;
};

/**
 * Text that arrives word by word. Screen readers get the sentence once, whole;
 * the moving pieces are hidden from them.
 */
export function AnimatedText({ text, delay = 0 }: AnimatedTextProps) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, i) => (
          <span key={i}>
            {i > 0 && ' '}
            <span
              className={cx(styles.piece, 'motion-word')}
              style={motionDelay(delay + i * WORD_STEP)}
            >
              {word}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
