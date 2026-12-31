import { ClosingLine } from '@/components/molecules/ClosingLine/ClosingLine';
import { Section } from '../Section/Section';
import { ChatPhone } from './ChatPhone';
import styles from './SoundFamiliar.module.css';

/** The mentoring they already do, one message at a time. */
export function SoundFamiliar() {
  return (
    <div className={styles.section}>
      <Section
        ground="night"
        layout="split"
        align="middle"
        eyebrow="Sound familiar?"
        title={['You’re already the person', { text: 'people message.', tone: 'muted' }]}
        lead={[
          'The DMs from friends of friends. The “quick question” that turns into an hour. The SOP someone sends you at midnight.',
          'You’ve been mentoring all along, just without a schedule, a record or a proper way to keep those conversations going.',
        ]}
        under={
          <div className={styles.closing}>
            <ClosingLine size="sm">
              EduFurther gives those conversations <span className={styles.home}>a home.</span>
            </ClosingLine>
          </div>
        }
      >
        <ChatPhone />
      </Section>
    </div>
  );
}
