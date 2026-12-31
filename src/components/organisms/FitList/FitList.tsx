import { Button } from '@/components/atoms/Button/Button';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { FIT } from '@/content/mentors';
import { cta } from '@/lib/analytics/ctaClicks';
import { signup } from '@/lib/links';
import { cx } from '@/lib/utils/cx';
import { Section } from '../Section/Section';
import styles from './FitList.module.css';

/** Who can mentor. */
export function FitList() {
  return (
    <div className={styles.fit}>
      <Section
        ground="action"
        layout="split"
        sticky
        leadWidth={440}
        eyebrow="Eligibility criteria"
        title={['Could you be', { text: 'a mentor?', tone: 'mint' }]}
        lead="We’re looking for people who have navigated international education and are willing to share what they’ve learned."
        under={
          <div className="button-row">
            <Button
              variant="primary-on-dark"
              href={signup('mentor')}
              {...cta('fit_apply', 'signup_mentor')}
            >
              See if you’re a good fit
            </Button>
          </div>
        }
      >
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
      </Section>
    </div>
  );
}
