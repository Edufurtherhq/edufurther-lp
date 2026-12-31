import type { ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import styles from './ButtonNote.module.css';

type ButtonNoteProps = {
  /** What it takes, or what it costs. */
  note: string;
  align?: 'start' | 'center';
  /** The ground it sits on. */
  tone?: 'light' | 'dark';
  /** The button. */
  children: ReactNode;
};

/** A button with a line under it. */
export function ButtonNote({ note, align = 'start', tone = 'light', children }: ButtonNoteProps) {
  return (
    <div className={cx(styles.way, styles[align], styles[tone])}>
      <div className="button-row">{children}</div>
      <p>{note}</p>
    </div>
  );
}
