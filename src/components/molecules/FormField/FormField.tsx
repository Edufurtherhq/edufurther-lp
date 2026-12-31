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
  /** Says so beside the label. */
  optional?: boolean;
  hint?: string;
  /** What is wrong and how to fix it. The hint stays. */
  error?: string;
  children: (control: FieldControlProps) => ReactNode;
};

/** What is wrong with a field, for the field to point at with aria-describedby. */
export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className={styles.error}>
      <Icon name="error" size={16} />
      {children}
    </p>
  );
}

/** A label, its control, then help. The error is read before the hint. */
export function FormField({ label, optional, hint, error, children }: FormFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(' ') || undefined;
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label} {optional && <span className={styles.optional}>(optional)</span>}
      </label>
      {children({ id, 'aria-describedby': describedBy, invalid: Boolean(error) })}
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}
