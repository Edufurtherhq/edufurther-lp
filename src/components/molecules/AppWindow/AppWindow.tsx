import type { ReactNode } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { MarqueeTrack } from '@/components/atoms/MarqueeTrack/MarqueeTrack';
import { cx } from '@/lib/utils/cx';
import styles from './AppWindow.module.css';

type AppWindowProps = {
  /** Can set --window-shadow. */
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
          <div className={styles.tabs}>
            <MarqueeTrack speed={40}>
              {tabs.map((name, i) => (
                <span key={name} className={cx(styles.tab, i === 0 && styles.open)}>
                  <Icon name="public" size={16} />
                  <span className={styles.name}>{name}</span>
                  <Icon name="close" size={14} />
                </span>
              ))}
            </MarqueeTrack>
          </div>
        ) : (
          <span className={styles.address}>{address}</span>
        )}
      </div>
      {children}
    </div>
  );
}
