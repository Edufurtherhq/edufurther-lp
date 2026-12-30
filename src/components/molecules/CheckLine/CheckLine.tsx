import { Icon } from '@/components/atoms/Icon/Icon';
import { cx } from '@/lib/utils/cx';
import styles from './CheckLine.module.css';

type CheckLineProps = {
  /** The tick takes the colour of the words, for a coloured card. */
  plain?: boolean;
  children: string;
};

/** A reassurance under a call to action. */
export function CheckLine({ plain, children }: CheckLineProps) {
  return (
    <p className={cx(styles.line, plain && styles.plain)}>
      <Icon name="check_circle" size={18} className={styles.icon} />
      {children}
    </p>
  );
}
