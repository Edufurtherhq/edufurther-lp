import { Icon } from '@/components/atoms/Icon/Icon';
import { Looping } from '@/components/atoms/Looping/Looping';
import { AppWindow } from '@/components/molecules/AppWindow/AppWindow';
import { ClosingLine } from '@/components/molecules/ClosingLine/ClosingLine';
import { DrawnSearch } from '@/components/molecules/DrawnSearch/DrawnSearch';
import { SEARCHING } from '@/content/mentees';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import { Section } from '../Section/Section';
import styles from './ProblemBrowser.module.css';

const FIRST_SECONDS = 2.6;
const EACH_SECONDS = 4;

/** The search that never ends: one question after another, with more tabs than anyone can read. */
export function ProblemBrowser() {
  return (
    <Section
      ground="navy"
      size="md"
      layout="split"
      middle
      title={[
        'Ambition is easy.',
        { text: 'Knowing what to do next?', tone: 'muted' },
        { text: 'That’s the hard part.', tone: 'mint' },
      ]}
      lead={[
        'You’ve searched Google. Watched the YouTube videos. Joined the WhatsApp groups. Asked around.',
        'And somehow, you still feel like you’re missing something.',
      ]}
      foot={
        <ClosingLine>
          You don’t need another 20 browser tabs.{' '}
          <span className={styles.need}>You need someone who understands the journey.</span>
        </ClosingLine>
      }
    >
      {/* What the picture asks, for anyone who cannot see it. */}
      <ul className="sr-only">
        {SEARCHING.questions.map(({ asks }) => (
          <li key={asks}>{asks}</li>
        ))}
      </ul>
      <Looping label="Search" className={styles.browser} buttonClassName={styles.stop}>
        <AppWindow tabs={SEARCHING.tabs}>
          <div className={styles.page}>
            <DrawnSearch className={styles.search}>
              <span className={cx('motion-loop', styles.query)}>{SEARCHING.query}</span>
            </DrawnSearch>
            {SEARCHING.questions.map(({ asks, found }, i) => (
              <span
                key={asks}
                className={cx('motion-loop', styles.asked)}
                style={motionDelay(FIRST_SECONDS + i * EACH_SECONDS)}
              >
                <Icon name="history" size={20} />
                {asks}
                <span className={styles.found}>{found}</span>
              </span>
            ))}
          </div>
        </AppWindow>
      </Looping>
    </Section>
  );
}
