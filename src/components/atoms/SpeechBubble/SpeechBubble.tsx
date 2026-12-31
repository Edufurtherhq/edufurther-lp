import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '@/lib/utils/cx';
import styles from './SpeechBubble.module.css';

/** What someone says in a drawn call. White unless `className` sets `--speech-ground`. */
export function SpeechBubble({ className, ...span }: ComponentPropsWithoutRef<'span'>) {
  return <span {...span} className={cx(styles.bubble, className)} />;
}
