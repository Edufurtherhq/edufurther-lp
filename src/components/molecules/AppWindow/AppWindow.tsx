import type { ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import styles from './AppWindow.module.css';

type AppWindowProps = {
  /** In the address bar. */
  address: string;
  className?: string;
  children: ReactNode;
};

/** A drawn browser window. A picture: the words beside it say what it shows. */
export function AppWindow({ address, className, children }: AppWindowProps) {
  return (
    <div aria-hidden="true" className={cx(styles.window, className)}>
      <div className={styles.bar}>
        <i className={styles.dot} />
        <i className={styles.dot} />
        <i className={styles.dot} />
        <span className={styles.address}>{address}</span>
      </div>
      {children}
    </div>
  );
}
