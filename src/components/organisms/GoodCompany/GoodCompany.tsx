import type { Mentor, MentorStory } from '@/lib/backend';
import { cx } from '@/lib/utils/cx';
import { MentorArrows, MentorCards } from '../MentorRow/MentorCards';
import { Section } from '../Section/Section';
import { MentorQuotes } from './MentorQuotes';
import styles from './GoodCompany.module.css';

type GoodCompanyProps = {
  /** Everyone listed, to find the photos of those quoted. */
  listed: readonly Mentor[];
  /** Those in the row. */
  mentors: readonly MentorStory[];
};

/** Who is already a mentor: what three of them say, then a row of them. */
export function GoodCompany({ listed, mentors }: GoodCompanyProps) {
  return (
    <Section
      bleed
      eyebrow="Who’s already here"
      title={['You’ll be in', { text: 'good company.', tone: 'action' }]}
      leadAt="beside"
      lead="People who’ve walked the journey, built their futures and decided to help someone else do the same."
    >
      <div className={styles.parts}>
        <div className="site-wrap">
          <MentorQuotes listed={listed} />
        </div>
        {mentors.length > 0 && (
          <div className={styles.row}>
            <div className={cx('site-wrap', styles.arrows)}>
              <MentorArrows />
            </div>
            <MentorCards mentors={mentors} />
          </div>
        )}
      </div>
    </Section>
  );
}
