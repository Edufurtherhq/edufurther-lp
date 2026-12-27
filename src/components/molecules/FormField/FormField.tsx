import { useId, type ReactNode } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import styles from './FormField.module.css';

/** What the control needs so the field can label and describe it. */
export type FieldControlProps = {
  id: string;
  'aria-describedby'?: string;
  invalid: boolean;
};

type FormFieldProps = {
  label: string;
  hint?: string;
  /** What is wrong and how to fix it. The hint stays. */
  error?: string;
  children: (control: FieldControlProps) => ReactNode;
};

/** A label, its control, then help. The error is read before the hint. */
export function FormField({ label, hint, error, children }: FormFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(' ') || undefined;
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {children({ id, 'aria-describedby': describedBy, invalid: Boolean(error) })}
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className={styles.error}>
          <Icon name="error" size={16} />
          {error}
        </p>
      )}
    </div>
  );
}
