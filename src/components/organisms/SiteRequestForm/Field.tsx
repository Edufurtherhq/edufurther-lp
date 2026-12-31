import { useId } from 'react';
import { Input, Textarea } from '@/components/atoms/Input/Input';
import { Radio } from '@/components/atoms/Radio/Radio';
import { FieldError, FormField } from '@/components/molecules/FormField/FormField';
import type { RequestField } from '@/content/requests';
import { cx } from '@/lib/utils/cx';
import styles from './SiteRequestForm.module.css';

type FieldProps = {
  field: RequestField;
  required: boolean;
  error?: string;
  startsAs?: string;
  onLeave: () => void;
  onChange: () => void;
};

/** One question of a form: a line to type on, a few lines, or a choice in view. */
export function Field({ field, required, error, startsAs, onLeave, onChange }: FieldProps) {
  const id = useId();
  const { name, label, optional, type, placeholder, autoComplete = 'off' } = field;
  const { half, rows, options, pills } = field;
  if (options)
    return (
      <fieldset
        role="radiogroup"
        aria-invalid={error ? true : undefined}
        aria-describedby={error && id}
        className={cx(styles.choices, pills && styles.pills)}
        onChange={onChange}
      >
        <legend className={styles.name}>
          <b>{label}</b>
        </legend>
        {options.map((choice) => (
          <Radio
            pill={pills}
            key={choice.value}
            name={name}
            value={choice.value}
            required={required}
          >
            {choice.label}
          </Radio>
        ))}
        {error && <FieldError id={id}>{error}</FieldError>}
      </fieldset>
    );
  return (
    <div className={half ? styles.half : undefined}>
      <FormField label={label} optional={optional} error={error}>
        {(control) => {
          const line = {
            ...control,
            name,
            placeholder,
            autoComplete,
            required,
            defaultValue: startsAs,
            onBlur: onLeave,
            onChange,
          };
          return rows ? <Textarea {...line} rows={rows} /> : <Input {...line} type={type} />;
        }}
      </FormField>
    </div>
  );
}
