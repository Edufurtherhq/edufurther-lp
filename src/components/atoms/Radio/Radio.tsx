import type { ComponentPropsWithRef, ReactNode } from 'react';
import styles from './Radio.module.css';

type RadioProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> & {
  children: ReactNode;
};

/**
 * One choice with its label; the whole line is the target. Radios sharing a
 * `name` get arrow keys and one tab stop from the browser. Wrap the group in a
 * fieldset with a legend.
 */
export function Radio({ children, className, ...rest }: RadioProps) {
  return (
    <label className={styles.line}>
      <input {...rest} type="radio" className={styles.radio} />
      <span className={className}>{children}</span>
    </label>
  );
}
