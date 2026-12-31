import type { CSSProperties } from 'react';
import { LETTER_STEP, motionDelay, WORD_STEP } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './AnimatedText.module.css';

/** arrive: word by word, once. type: letter by letter, once. lit: each word darkens as the page is scrolled past it. */
export type TextMotion = 'arrive' | 'type' | 'lit';

type AnimatedTextProps = {
  text: string;
  motion?: TextMotion;
  /** Seconds before it starts. */
  delay?: number;
  /** Seconds between one arriving word and the next. */
  step?: number;
  /** What the same line says before this, so this waits its turn. */
  before?: string;
};

/** Per cent of the way up the screen: where the first word lights, and how far on the next does. */
const LIT = { from: 8, step: 1.3 };
const litFrom = (word: number) =>
  ({ '--lit-from': `${(LIT.from + word * LIT.step).toFixed(1)}%` }) as CSSProperties;

/**
 * Text that moves piece by piece. Screen readers get the sentence once, whole;
 * the moving pieces are hidden from them.
 */
export function AnimatedText({
  text,
  motion = 'arrive',
  delay = 0,
  step = WORD_STEP,
  before = '',
}: AnimatedTextProps) {
  const words = text.split(' ');
  const wordsBefore = before ? before.split(' ').length : 0;
  const lettersBefore = (i: number) =>
    [before, ...words.slice(0, i), ''].join(' ').trimStart().length;
  const piece = (word: string, i: number) => {
    if (motion === 'type')
      return (
        <span className={styles.piece}>
          {[...word].map((letter, j) => (
            <span
              key={j}
              className="motion-letter"
              style={motionDelay(delay + (lettersBefore(i) + j) * LETTER_STEP)}
            >
              {letter}
            </span>
          ))}
        </span>
      );
    const lit = motion === 'lit';
    return (
      <span
        className={cx(styles.piece, lit ? 'motion-lit' : 'motion-word')}
        style={lit ? litFrom(wordsBefore + i) : motionDelay(delay + (wordsBefore + i) * step)}
      >
        {word}
      </span>
    );
  };
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={i}>
            {i > 0 && ' '}
            {piece(word, i)}
          </span>
        ))}
      </span>
    </>
  );
}
