'use client';

import Link from 'next/link';
import { track } from '@/lib/analytics/events';
import { pageAt, pagePath, ROLES, type PageKey, type Role } from '@/lib/links';
import { rememberRole } from '@/lib/rememberedRole';
import { cx } from '@/lib/utils/cx';
import styles from './RolePills.module.css';

const LABELS: Record<Role, string> = { mentee: 'Mentee', mentor: 'Mentor', partner: 'Partner' };

type RolePillsProps = {
  /** Names the landmark: a page shows two of these. */
  label: string;
  active: PageKey;
  /** dark: outlined, for navy grounds. */
  tone?: 'light' | 'dark';
  className?: string;
};

export function RolePills({ label, active, tone = 'light', className }: RolePillsProps) {
  const choose = (role: Role) => {
    rememberRole(role);
    // Counted from the four pages only: a legal page shows Home's nav, but is not Home.
    const from = pageAt(window.location.pathname);
    if (from && role !== from) track('audience_switched', { from, to: role });
  };
  return (
    <nav aria-label={label} className={cx(styles.nav, styles[tone], className)}>
      <span className={cx('eyebrow', styles.label)}>I’m a</span>
      <ul className={styles.group}>
        {ROLES.map((role) => (
          <li key={role} className={styles.item}>
            <Link
              href={pagePath(role)}
              className={styles.pill}
              aria-current={role === active ? 'page' : undefined}
              onClick={() => choose(role)}
              // The middle button: opened in a new tab, chosen all the same.
              onAuxClick={(e) => e.button === 1 && choose(role)}
            >
              {LABELS[role]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
