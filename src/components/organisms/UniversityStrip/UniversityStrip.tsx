import { useId } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Marquee } from '@/components/molecules/Marquee/Marquee';
import styles from './UniversityStrip.module.css';

type UniversityStripProps = {
  heading: string;
  /** Names. Logos join them once each school has cleared its own. */
  schools: readonly string[];
};

export function UniversityStrip({ heading, schools }: UniversityStripProps) {
  const id = useId();
  if (schools.length === 0) return null;
  return (
    <section aria-labelledby={id} className={styles.strip}>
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
    </section>
  );
}
