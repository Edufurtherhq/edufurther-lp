import { SmartLink } from '@/components/atoms/SmartLink/SmartLink';
import { Section, type SectionProps } from '@/components/organisms/Section/Section';
import { EMAILS } from '@/content/emails';
import { FAQ_ID, type FaqSet } from '@/content/faq';
import { faqQuestion } from '@/lib/analytics/ctaClicks';
import { SUPPORT_EMAIL, support, type PageKey } from '@/lib/links';
import styles from './Faq.module.css';

/** A page's questions. The browser opens and closes them, so they work before any script does. */
export function Faq({
  page,
  size = 'md',
  title,
  lead,
  items,
}: FaqSet & { page: PageKey } & Pick<SectionProps, 'size'>) {
  return (
    <Section
      id={FAQ_ID}
      ground="subtle"
      size={size}
      leadWidth={600}
      layout="split"
      title={title}
      lead={
        <>
          {lead} Email us at{' '}
          <SmartLink href={support(EMAILS[page])} className={styles.email}>
            {SUPPORT_EMAIL}
          </SmartLink>
        </>
      }
    >
      <ul className={styles.list}>
        {items.map(({ question, answer }, i) => (
          <li key={question}>
            {/* Sharing a name, opening one closes the others. */}
            <details name={FAQ_ID} open={i === 0}>
              <summary className={styles.question} {...faqQuestion(i)}>
                <h3>{question}</h3>
              </summary>
              <p className={styles.answer}>{answer}</p>
            </details>
          </li>
        ))}
      </ul>
    </Section>
  );
}
