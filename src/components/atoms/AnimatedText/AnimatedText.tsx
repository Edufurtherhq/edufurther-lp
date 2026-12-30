import type { CSSProperties } from 'react';
import { motionDelay, WORD_STEP } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './AnimatedText.module.css';

type AnimatedTextProps = {
  text: string;
  /** arrive: on its own, once. lit: each word darkens as the page is scrolled past it. */
  motion?: 'arrive' | 'lit';
  /** Seconds before the first word arrives. */
  delay?: number;
  /** How many words of the same line come before these. */
  after?: number;
};

/** Per cent of the way up the screen: where the first word lights, and how far on the next does. */
const LIT = { from: 8, step: 1.3 };
const litFrom = (word: number) =>
  ({ '--lit-from': `${(LIT.from + word * LIT.step).toFixed(1)}%` }) as CSSProperties;

/**
 * Text that moves word by word. Screen readers get the sentence once, whole;
 * the moving pieces are hidden from them.
 */
export function AnimatedText({ text, motion = 'arrive', delay = 0, after = 0 }: AnimatedTextProps) {
  const arrives = motion === 'arrive';
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, i) => (
          <span key={i}>
            {i > 0 && ' '}
            <span
              className={cx(styles.piece, arrives ? 'motion-word' : 'motion-lit')}
              style={arrives ? motionDelay(delay + (after + i) * WORD_STEP) : litFrom(after + i)}
            >
              {word}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
