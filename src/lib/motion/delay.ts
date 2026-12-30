import type { CSSProperties } from 'react';

/** Seconds between one word and the next, wherever a line arrives word by word. */
export const WORD_STEP = 0.08;
/** And between letters, wherever a line is typed. */
export const LETTER_STEP = 0.05;
/** When a typed line is done, and what comes after it can start. */
export const typedBy = (text: string) => text.length * LETTER_STEP + 0.1;

/** When an animation from motion.css starts, in seconds. */
export const motionDelay = (seconds: number) =>
  ({ '--motion-delay': `${seconds.toFixed(3)}s` }) as CSSProperties;
