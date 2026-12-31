import { Button } from '@/components/atoms/Button/Button';
import { Icon } from '@/components/atoms/Icon/Icon';
import { EMAILS } from '@/content/emails';
import { ASSURANCES, WRITE_TO_US } from '@/content/partners';
import { PARTNERSHIP } from '@/content/requests';
import { cta } from '@/lib/analytics/ctaClicks';
import { PARTNER_FORM_ID, support } from '@/lib/links';
import { Section } from '../Section/Section';
import { SiteRequestForm } from '../SiteRequestForm/SiteRequestForm';
import styles from './PartnerTalk.module.css';

type PartnerTalkProps = {
  /** Takes requests here. Off, it asks for an email instead: every button on the page leads here. */
  form: boolean;
};

/** Where every way to partner ends: tell us who you are. */
export function PartnerTalk({ form }: PartnerTalkProps) {
  return (
    <div className={styles.section}>
      <Section
        id={PARTNER_FORM_ID}
        ground="navy-grid"
        layout="split"
        eyebrow="Partner with us"
        title={['Let’s talk about the students', { text: 'heading your way.', tone: 'mint' }]}
        lead="Tell us who you are and what you have in mind. The partnerships team will reply by email."
        leadWidth={480}
        under={
          <ul className={styles.assurances}>
            {ASSURANCES.map((one) => (
              <li key={one}>
                <Icon name="check_circle" size={22} className={styles.tick} />
                {one}
              </li>
            ))}
          </ul>
        }
      >
        <div className={styles.card}>
          {form ? (
            <SiteRequestForm form={PARTNERSHIP} />
          ) : (
            <div className={styles.write}>
              <p>{WRITE_TO_US.body}</p>
              <Button
                size="pill"
                arrow
                href={support(EMAILS.partner)}
                {...cta('partner_email', 'email')}
              >
                {WRITE_TO_US.action}
              </Button>
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}
