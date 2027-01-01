import { useId, type ReactNode } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Marquee } from '@/components/molecules/Marquee/Marquee';
import { cx } from '@/lib/utils/cx';
import styles from './UniversityStrip.module.css';

type UniversityStripProps = {
  heading: string;
  /** Names. Logos join them once each school has cleared its own. */
  schools: readonly string[];
  /**
   * follows: part of the section above it, so no line between them, and less air.
   * inside: within another section, with a heading under that section's.
   */
  place?: 'follows' | 'inside';
  /** A way on, under them. */
  children?: ReactNode;
};

export function UniversityStrip({ heading, schools, place, children }: UniversityStripProps) {
  const id = useId();
  const Heading = place === 'inside' ? 'h3' : 'h2';
  if (schools.length === 0) return null;
  return (
    <section aria-labelledby={id} className={cx(styles.strip, place && styles[place])}>
      <Heading id={id} className={styles.heading}>
        {heading}
      </Heading>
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
