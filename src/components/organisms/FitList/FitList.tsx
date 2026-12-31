import { useId } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { SectionHeader } from '@/components/molecules/SectionHeader/SectionHeader';
import { FIT } from '@/content/mentors';
import { cta } from '@/lib/analytics/ctaClicks';
import { signup } from '@/lib/links';
import { cx } from '@/lib/utils/cx';
import styles from './FitList.module.css';

/** Who can mentor. The title stays beside the list while it goes by. */
export function FitList() {
  const id = useId();
  return (
    <section aria-labelledby={id} className={styles.section}>
      <div className={cx('site-wrap cols-2', styles.columns)}>
        <div className={styles.side}>
          <SectionHeader
            id={id}
            tone="dark"
            leadWidth={440}
            eyebrow="Eligibility criteria"
            title={['Could you be', { text: 'a mentor?', tone: 'mint' }]}
            lead="We’re looking for people who have navigated international education and are willing to share what they’ve learned."
          />
          <div className="button-row">
            <Button
              variant="primary-on-dark"
              href={signup('mentor')}
              {...cta('fit_apply', 'signup_mentor')}
            >
              See if you’re a good fit
            </Button>
          </div>
        </div>
        <ul className={styles.list}>
          {FIT.map(({ icon, title, body }) => (
            <li key={icon} className={cx('motion-arrive', styles.row)}>
              <IconTile name={icon} size={52} iconSize={24} className={styles.icon} />
              <div>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.body}>{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
