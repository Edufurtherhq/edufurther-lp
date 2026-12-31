import { useId, type ReactNode } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Marquee } from '@/components/molecules/Marquee/Marquee';
import { cx } from '@/lib/utils/cx';
import styles from './UniversityStrip.module.css';

type UniversityStripProps = {
  heading: string;
  /** Names. Logos join them once each school has cleared its own. */
  schools: readonly string[];
  /** Part of the section above it: no line between them, and less air. */
  follows?: boolean;
  /** A way on, under them. */
  children?: ReactNode;
};

export function UniversityStrip({ heading, schools, follows, children }: UniversityStripProps) {
  const id = useId();
  if (schools.length === 0) return null;
  return (
    <section aria-labelledby={id} className={cx(styles.strip, follows && styles.follows)}>
      <h2 id={id} className={styles.heading}>
        {heading}
      </h2>
      <Marquee label="Schools" gap="xl">
        {schools.map((school) => (
          <span key={school} className={styles.school}>
            <Icon name="account_balance" size={28} />
            {school}
          </span>
        ))}
      </Marquee>
      {children && <div className={cx('site-wrap button-row', styles.way)}>{children}</div>}
    </section>
  );
}
