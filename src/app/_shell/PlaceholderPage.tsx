import { SiteLayout } from '@/components/templates/SiteLayout/SiteLayout';
import { PAGES } from '@/content/pages';
import type { PageKey } from '@/lib/links';
import styles from './PlaceholderPage.module.css';

/** Holds each address until its page ships (PRs L5 to L8). */
export function PlaceholderPage({ page }: { page: PageKey }) {
  return (
    <SiteLayout active={page}>
      <div className={styles.page}>
        <h1 className={styles.title}>{PAGES[page].title}</h1>
        <p>This page is on its way.</p>
      </div>
    </SiteLayout>
  );
}
