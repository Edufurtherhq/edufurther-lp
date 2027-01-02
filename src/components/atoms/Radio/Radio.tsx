import type { ComponentPropsWithRef, ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import styles from './Radio.module.css';

type RadioProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> & {
  /** A button of its own, filled once picked, not a dot beside words. */
  pill?: boolean;
  children: ReactNode;
};

/**
 * One choice with its label; the whole line is the target. Radios sharing a
 * `name` get arrow keys and one tab stop from the browser. Wrap the group in a
 * fieldset with a legend.
 */
export function Radio({ pill, children, className, ...rest }: RadioProps) {
  return (
    <label className={cx(styles.line, pill && styles.pill)}>
      <input {...rest} type="radio" className={styles.radio} />
      <span className={className}>{children}</span>
    </label>
  );
}
