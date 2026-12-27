import { Icon } from '@/components/atoms/Icon/Icon';
import styles from './CheckLine.module.css';

/** A reassurance under a call to action. */
export function CheckLine({ children }: { children: string }) {
  return (
    <p className={styles.line}>
      <Icon name="check_circle" size={20} className={styles.icon} />
      {children}
    </p>
  );
}
