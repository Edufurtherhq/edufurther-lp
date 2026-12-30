import type { ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import { Icon } from '@/components/atoms/Icon/Icon';
import styles from './Notice.module.css';

type NoticeProps = {
  /** danger interrupts a screen reader; success waits its turn. */
  tone: 'danger' | 'success';
  /** Nothing yet: pass null or false, and keep the Notice itself on the page. */
  children: ReactNode;
};

/**
 * Always render it, and change what is inside: a screen reader only announces a
 * change to a region that was already there. Hence two regions, one per tone.
 */
export function Notice({ tone, children }: NoticeProps) {
  const box = children && (
    <div className={cx(styles.notice, styles[tone])}>
      <p>{children}</p>
      <Icon name={tone === 'danger' ? 'error' : 'check_circle'} size={24} className={styles.icon} />
    </div>
  );
  return (
    <div>
      <div role="alert">{tone === 'danger' && box}</div>
      <div role="status">{tone === 'success' && box}</div>
    </div>
  );
}
