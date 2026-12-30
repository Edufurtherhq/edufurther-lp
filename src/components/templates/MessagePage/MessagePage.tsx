import type { ReactNode } from 'react';
import { SectionHeader } from '@/components/molecules/SectionHeader/SectionHeader';
import { SiteLayout } from '@/components/templates/SiteLayout/SiteLayout';
import type { PageKey } from '@/lib/links';
import { cx } from '@/lib/utils/cx';
import styles from './MessagePage.module.css';

type MessagePageProps = {
  active: PageKey;
  title: string;
  lead: string;
  /** What to do next: a button or two. */
  children: ReactNode;
};

/** A page that says one thing and offers a way on. */
export function MessagePage({ active, title, lead, children }: MessagePageProps) {
  return (
    <SiteLayout active={active}>
      <div className={styles.page}>
        <SectionHeader as="h1" align="center" title={title} lead={lead} />
        <div className={cx('button-row', styles.actions)}>{children}</div>
      </div>
    </SiteLayout>
  );
}
