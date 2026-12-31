import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '@/lib/utils/cx';
import styles from './SpeechBubble.module.css';

type SpeechBubbleProps = ComponentPropsWithoutRef<'span'> & {
  /** Said by whoever's screen it is: it points the other way. */
  mine?: boolean;
};

/**
 * What someone says in a drawn call or chat. White, and in half bold, unless `className` sets
 * `--speech-ground`, `--speech-text` or `--speech-weight`.
 */
export function SpeechBubble({ mine, className, ...span }: SpeechBubbleProps) {
  return <span {...span} className={cx(styles.bubble, mine && styles.mine, className)} />;
}
