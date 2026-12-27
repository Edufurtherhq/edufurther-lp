import type { ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import { Icon } from '@/components/atoms/Icon/Icon';
import styles from './Notice.module.css';

type NoticeProps = {
  /** danger interrupts a screen reader; success waits its turn. */
  tone: 'danger' | 'success';
  children: ReactNode;
};

export function Notice({ tone, children }: NoticeProps) {
  return (
    <div role={tone === 'danger' ? 'alert' : 'status'} className={cx(styles.notice, styles[tone])}>
      <p>{children}</p>
      <Icon name={tone === 'danger' ? 'error' : 'check_circle'} size={24} className={styles.icon} />
    </div>
  );
}
