import type { CSSProperties } from 'react';

/** Seconds between one word and the next, wherever a line arrives word by word. */
export const WORD_STEP = 0.08;

/** When an animation from motion.css starts, in seconds. */
export const motionDelay = (seconds: number) =>
  ({ '--motion-delay': `${seconds.toFixed(3)}s` }) as CSSProperties;
