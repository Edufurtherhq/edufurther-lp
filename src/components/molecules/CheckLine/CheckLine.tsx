import { Icon } from '@/components/atoms/Icon/Icon';
import { cx } from '@/lib/utils/cx';
import styles from './CheckLine.module.css';

type CheckLineProps = {
  /** The tick takes the colour of the words, for a coloured card. --tick: or one of its own. */
  plain?: boolean;
  /** lg: a line of a list beside a form. */
  size?: 'lg';
  children: string;
};

/** A reassurance under a call to action. */
export function CheckLine({ plain, size, children }: CheckLineProps) {
  return (
    <p className={cx(styles.line, plain && styles.plain, size && styles[size])}>
      <Icon name="check_circle" size={size ? 22 : 18} className={styles.icon} />
      {children}
    </p>
  );
}
