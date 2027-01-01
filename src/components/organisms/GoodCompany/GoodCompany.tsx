import { OUR_SCHOOLS } from '@/content/home';
import type { Mentor, MentorStory } from '@/lib/backend';
import type { QuotePhoto } from '@/lib/config/env';
import { cx } from '@/lib/utils/cx';
import { MentorArrows, MentorCards } from '../MentorRow/MentorCards';
import { Section } from '../Section/Section';
import { UniversityStrip } from '../UniversityStrip/UniversityStrip';
import { MentorQuotes } from './MentorQuotes';
import { NominateCard } from './NominateCard';
import styles from './GoodCompany.module.css';

type GoodCompanyProps = {
  /** Everyone listed, to find the photos of those quoted. */
  listed: readonly Mentor[];
  /** Of those quoted who are not listed, by handle. */
  quotePhotos?: Readonly<Record<string, QuotePhoto>>;
  /** Those in the row. */
  mentors: readonly MentorStory[];
  /** Where they study and work. */
  schools: readonly string[];
  /** The address to pass on, where people can nominate someone. */
  invite?: string | null;
};

/** Who is already a mentor: what three of them say, a row of them, and where they study. */
export function GoodCompany({ listed, quotePhotos, mentors, schools, invite }: GoodCompanyProps) {
  return (
    <div className={styles.company}>
      <Section
        bleed
        eyebrow="Who’s already here"
        title={['You’ll be in', { text: 'good company.', tone: 'action' }]}
        leadAt="beside"
        lead="People who’ve walked the journey, built their futures and decided to help someone else do the same."
      >
        <div className={styles.parts}>
          <div className="site-wrap">
            <MentorQuotes listed={listed} photos={quotePhotos} />
          </div>
          {mentors.length > 0 && (
            <div className={styles.row}>
              <div className={cx('site-wrap', styles.arrows)}>
                <MentorArrows />
              </div>
              <MentorCards mentors={mentors} />
            </div>
          )}
          <UniversityStrip place="inside" heading={OUR_SCHOOLS} schools={schools} />
          {invite && (
            <div className="site-wrap">
              <NominateCard mentors={listed} invite={invite} />
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}
