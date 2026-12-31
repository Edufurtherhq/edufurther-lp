import type { ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import styles from './ClosingLine.module.css';

/** The last word of a section, before the next one starts. */
export function ClosingLine({
  size = 'md',
  children,
}: {
  size?: 'sm' | 'md';
  children: ReactNode;
}) {
  return <p className={cx(styles.line, styles[size])}>{children}</p>;
}
