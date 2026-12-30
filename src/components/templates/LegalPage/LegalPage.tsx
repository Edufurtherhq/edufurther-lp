import type { ReactNode } from 'react';
import { SectionHeader } from '@/components/molecules/SectionHeader/SectionHeader';
import { SiteLayout } from '@/components/templates/SiteLayout/SiteLayout';
import { LEGAL_PAGES, type LegalKey } from '@/content/pages';
import styles from './LegalPage.module.css';

type LegalPageProps = {
  page: LegalKey;
  /** The date it took effect, as it reads. */
  effective: string;
  /** Plain headings, paragraphs and lists: they are styled here. */
  children: ReactNode;
};

/** A long read: one narrow column of the owner's own words. */
export function LegalPage({ page, effective, children }: LegalPageProps) {
  return (
    <SiteLayout active="home">
      <div className="site-wrap site-end">
        <div className={styles.page}>
          <SectionHeader
            as="h1"
            eyebrow="Legal"
            title={LEGAL_PAGES[page].title}
            lead={`Effective date: ${effective}`}
          />
          <div className={styles.text}>{children}</div>
        </div>
      </div>
    </SiteLayout>
  );
}
