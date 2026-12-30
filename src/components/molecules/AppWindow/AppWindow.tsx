import type { CSSProperties, ReactNode } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { cx } from '@/lib/utils/cx';
import styles from './AppWindow.module.css';

type AppWindowProps = {
  className?: string;
  children: ReactNode;
} & (
  | {
      /** In the address bar. */
      address: string;
      tabs?: never;
    }
  | {
      address?: never;
      /** Too many to see at once: they pass by. Put it in a Looping. */
      tabs: readonly string[];
    }
);

/** A drawn browser window. A picture: the words beside it say what it shows. */
export function AppWindow({ address, tabs, className, children }: AppWindowProps) {
  return (
    <div aria-hidden="true" className={cx(styles.window, tabs && styles.dark, className)}>
      <div className={styles.bar}>
        <i className={styles.dot} />
        <i className={styles.dot} />
        <i className={styles.dot} />
        {tabs ? (
          <span className={styles.tabs}>
            <span
              className={cx('motion-loop motion-marquee', styles.track)}
              style={{ '--motion-speed': '40s' } as CSSProperties}
            >
              {/* Twice, so the loop has no gap. */}
              {[...tabs, ...tabs].map((name, i) => (
                <span key={i} className={cx(styles.tab, i % tabs.length === 0 && styles.open)}>
                  <Icon name="public" size={16} />
                  <span className={styles.name}>{name}</span>
                  <Icon name="close" size={14} />
                </span>
              ))}
            </span>
          </span>
        ) : (
          <span className={styles.address}>{address}</span>
        )}
      </div>
      {children}
    </div>
  );
}
