import type { ComponentPropsWithRef } from 'react';
import { cx } from '@/lib/utils/cx';
import { Icon } from '../Icon/Icon';
import styles from './Input.module.css';

type Look = {
  /** The one way to mark a field wrong: it becomes aria-invalid. */
  invalid?: boolean;
  /** No box of its own until it has the focus: it sits in one, such as a search bar. */
  bare?: boolean;
};

/** Each of these needs a label from its caller; FormField gives it one. */
export function Input({
  invalid,
  bare,
  className,
  ...rest
}: Omit<ComponentPropsWithRef<'input'>, 'aria-invalid'> & Look) {
  return (
    <input
      {...rest}
      className={cx(styles.field, bare && styles.bare, className)}
      aria-invalid={invalid || undefined}
    />
  );
}

export function Textarea({
  invalid,
  className,
  rows = 5,
  ...rest
}: Omit<ComponentPropsWithRef<'textarea'>, 'aria-invalid'> & Pick<Look, 'invalid'>) {
  return (
    <textarea
      {...rest}
      rows={rows}
      className={cx(styles.field, styles.textarea, className)}
      aria-invalid={invalid || undefined}
    />
  );
}

export type Option = { value: string; label: string };

type SelectProps = Omit<ComponentPropsWithRef<'select'>, 'children'> &
  Pick<Look, 'bare'> & { options: readonly Option[] };

/** The browser's own select: the phone's native picker, and nothing to load. */
export function Select({ bare, className, options, ...rest }: SelectProps) {
  return (
    <span className={styles.selectWrap}>
      <select {...rest} className={cx(styles.field, styles.select, bare && styles.bare, className)}>
        {options.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <Icon name="expand_more" size={24} className={styles.arrow} />
    </span>
  );
}
