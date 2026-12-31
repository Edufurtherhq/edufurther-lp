import { Button } from '@/components/atoms/Button/Button';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { PARTNER_STEPS, SEND_A_REQUEST } from '@/content/partners';
import { cta } from '@/lib/analytics/ctaClicks';
import { partnerForm } from '@/lib/links';
import { cx } from '@/lib/utils/cx';
import { Section } from '../Section/Section';
import styles from './PartnerSteps.module.css';

/** From a first message to a partnership students can see. */
export function PartnerSteps() {
  return (
    <div className={styles.section}>
      <Section
        eyebrow="How it works"
        title={['From hello to live', { text: 'in four steps.', tone: 'action' }]}
        aside={
          <div className="button-row">
            <Button
              variant="secondary-outlined"
              size="pill"
              href={partnerForm()}
              {...cta('steps_partner', 'page')}
            >
              {SEND_A_REQUEST}
            </Button>
          </div>
        }
      >
        <ol className={cx('cols-4', styles.steps)}>
          {PARTNER_STEPS.map(({ icon, title, body }, i) => (
            <li key={title} className={cx('motion-arrive', styles.step)}>
              <IconTile name={icon} size={64} iconSize={28} className={styles.icon} />
              <p className={cx('eyebrow', styles.number)}>Step {i + 1}</p>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.body}>{body}</p>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
}
