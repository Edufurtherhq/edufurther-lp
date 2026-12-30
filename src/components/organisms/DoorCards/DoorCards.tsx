import Link from 'next/link';
import { ArrowCircle } from '@/components/atoms/ArrowCircle/ArrowCircle';
import { Icon } from '@/components/atoms/Icon/Icon';
import { CheckLine } from '@/components/molecules/CheckLine/CheckLine';
import { WAY_IN, type Door } from '@/content/home';
import { cta } from '@/lib/analytics/ctaClicks';
import { pagePath } from '@/lib/links';
import { cx } from '@/lib/utils/cx';
import styles from './DoorCards.module.css';

/** One way in for each kind of visitor. The link covers its whole card. */
export function DoorCards({ doors }: { doors: readonly Door[] }) {
  return (
    <ul className={cx('cols-3', styles.grid)}>
      {doors.map(({ to, tone, icon, who, title, body, checks }) => (
        <li key={to} className={cx(styles.card, styles[tone])}>
          <span className={styles.icon}>
            <Icon name={icon} size={30} />
          </span>
          <div className={styles.words}>
            <p className={cx('eyebrow', styles.who)}>{who}</p>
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
          <Link
            href={pagePath(to)}
            className={cx('card-link', styles.link)}
            {...cta(`door_${to}`, 'page')}
          >
            {WAY_IN[to]}
            <ArrowCircle className={styles.arrow} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
