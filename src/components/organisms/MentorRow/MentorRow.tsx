import type { ReactNode } from 'react';
import type { MentorStory } from '@/lib/backend';
import { Section, type SectionProps } from '../Section/Section';
import { MentorArrows, MentorCards } from './MentorCards';

type MentorRowProps = Pick<SectionProps, 'eyebrow' | 'title' | 'lead' | 'leadWidth' | 'size'> & {
  mentors: readonly MentorStory[];
  /** A way on, beside the arrows. */
  action?: ReactNode;
};

/** A row of mentors, under a title. */
export function MentorRow({ mentors, action, ...header }: MentorRowProps) {
  if (mentors.length === 0) return null;
  return (
    <Section
      {...header}
      bleed
      aside={
        <div className="button-row">
          <MentorArrows />
          {action}
        </div>
      }
    >
      <MentorCards mentors={mentors} />
    </Section>
  );
}
