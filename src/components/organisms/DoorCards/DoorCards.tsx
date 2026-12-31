import Link from 'next/link';
import { ArrowCircle } from '@/components/atoms/ArrowCircle/ArrowCircle';
import { CheckLine } from '@/components/molecules/CheckLine/CheckLine';
import { ColorCard } from '@/components/molecules/ColorCard/ColorCard';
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
        <ColorCard
          key={to}
          tone={tone}
          icon={icon}
          eyebrow={who}
          title={title}
          body={body}
          className={styles.card}
        >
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
        </ColorCard>
      ))}
    </ul>
  );
}
