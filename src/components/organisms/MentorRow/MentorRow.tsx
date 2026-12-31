import type { ReactNode } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { MentorCard } from '@/components/molecules/MentorCard/MentorCard';
import { RowArrows } from '@/components/molecules/RowArrows/RowArrows';
import { cta } from '@/lib/analytics/ctaClicks';
import type { MentorStory } from '@/lib/backend';
import { explore } from '@/lib/links';
import { Section, type SectionProps } from '../Section/Section';
import styles from './MentorRow.module.css';

/** For the arrows that move it, beside the title. */
const ROW_ID = 'mentor-row';

type MentorRowProps = Pick<SectionProps, 'eyebrow' | 'title' | 'lead' | 'leadWidth' | 'size'> & {
  mentors: readonly MentorStory[];
  /** A way on, beside the arrows. */
  action?: ReactNode;
};

/** Mentors side by side, running off both edges of the page, then the way to all of them. */
export function MentorRow({ mentors, action, ...header }: MentorRowProps) {
  if (mentors.length === 0) return null;
  return (
    <Section
      {...header}
      bleed
      aside={
        <div className="button-row">
          <RowArrows rowId={ROW_ID} label="mentors" />
          {action}
        </div>
      }
    >
      <ul id={ROW_ID} className={styles.row}>
        {mentors.map((mentor) => (
          <li key={mentor.handle}>
            <MentorCard variant="story" mentor={mentor} />
          </li>
        ))}
        <li className={styles.end}>
          <p>There are more mentors to meet</p>
          <Button
            variant="primary-on-dark"
            size="pill"
            href={explore()}
            {...cta('mentor_row_end', 'explore')}
          >
            See all mentors
          </Button>
        </li>
      </ul>
    </Section>
  );
}
