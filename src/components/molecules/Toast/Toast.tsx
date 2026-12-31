import type { CSSProperties, ReactNode } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import type { IconName } from '@/components/atoms/Icon/iconNames';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { cx } from '@/lib/utils/cx';
import styles from './Toast.module.css';

type ToastProps = {
  icon: IconName;
  /** sm: a little tighter, with a bare icon. row: one line of a list, as big as its place there. */
  size?: 'sm' | 'md' | 'row';
  /** Places it, and moves it. Can set --toast-icon, a bare icon's colour. */
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/** What a drawn app says for a moment. */
export function Toast({ icon, size = 'md', className, style, children }: ToastProps) {
  return (
    <span className={cx(styles.toast, styles[size], className)} style={style}>
      {size === 'md' ? (
        <IconTile name={icon} size={28} iconSize={18} round className={styles.tile} />
      ) : (
        <Icon name={icon} size={18} className={styles.icon} />
      )}
      <span className={styles.words}>{children}</span>
    </span>
  );
}
