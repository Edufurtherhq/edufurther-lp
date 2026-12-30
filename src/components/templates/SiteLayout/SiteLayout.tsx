import type { ReactNode } from 'react';
import { Footer } from '@/components/organisms/Footer/Footer';
import { Nav } from '@/components/organisms/Nav/Nav';
import type { PageKey } from '@/lib/links';
import styles from './SiteLayout.module.css';

export function SiteLayout({ active, children }: { active: PageKey; children: ReactNode }) {
  return (
    <>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <Nav active={active} />
      <main id="main" tabIndex={-1} className={styles.main}>
        {children}
      </main>
      <Footer active={active} />
    </>
  );
}
