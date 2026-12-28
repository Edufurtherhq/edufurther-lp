import Link from 'next/link';
import { Icon } from '@/components/atoms/Icon/Icon';
import { CheckLine } from '@/components/molecules/CheckLine/CheckLine';
import type { Door } from '@/content/home';
import { cta as counted } from '@/lib/analytics/ctaClicks';
import { pagePath } from '@/lib/links';
import { cx } from '@/lib/utils/cx';
import styles from './DoorCards.module.css';

/** One way in for each kind of visitor. The link covers its whole card. */
export function DoorCards({ doors }: { doors: readonly Door[] }) {
  return (
    <ul className={styles.grid}>
      {doors.map(({ to, tone, icon, who, title, body, checks, cta }) => (
        <li key={to} className={cx(styles.card, styles[tone])}>
          <span className={styles.icon}>
            <Icon name={icon} size={28} />
          </span>
          <div className={styles.words}>
            <p className="eyebrow">{who}</p>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.body}>{body}</p>
          </div>
          <div className={styles.checks}>
            {checks.map((check) => (
              <CheckLine key={check} plain>
                {check}
              </CheckLine>
            ))}
          </div>
          <Link href={pagePath(to)} className={styles.link} {...counted(`door_${to}`, 'page')}>
            {cta}
            <span className={styles.arrow}>
              <Icon name="arrow_forward" size={20} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
