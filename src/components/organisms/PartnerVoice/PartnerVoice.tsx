import { Chip } from '@/components/atoms/Chip/Chip';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { PersonRow } from '@/components/molecules/PersonRow/PersonRow';
import type { Review } from '@/lib/backend';
import { mentoredBy, tellingReview } from '@/lib/mentors';
import { initialsOf } from '@/lib/utils/initials';
import { Section } from '../Section/Section';
import styles from './PartnerVoice.module.css';

/** What a partner looks for, as students say it. */
const LOOKED_FOR = /scholarship|fully funded/i;

/** What a student learned about that from a mentor, in their words. With no such review it is not there. */
export function PartnerVoice({ reviews }: { reviews: readonly Review[] }) {
  const review = tellingReview(reviews, LOOKED_FOR);
  if (!review) return null;
  const [first = '', last] = review.author.split(' ');
  return (
    <div className={styles.section}>
      <Section
        ground="grid"
        layout="split"
        align="middle"
        eyebrow="In their words"
        title={['Students want to know', { text: 'what you’re looking for.', tone: 'action' }]}
        leadWidth={440}
        lead="Our mentors help them understand it. Your partnership helps them hear it from you."
      >
        <figure className={styles.card}>
          <IconTile size={64} tone="action" className={styles.mark}>
            <span aria-hidden="true" className={styles.glyph}>
              “
            </span>
          </IconTile>
          <blockquote className={styles.quote}>
            <p>{review.quote}</p>
          </blockquote>
          <figcaption>
            <PersonRow
              photo={null}
              initials={initialsOf(first, last)}
              name={review.author}
              study={mentoredBy(review)}
              tone="blue"
              className={styles.who}
            >
              {review.topic && <Chip tone="soft">{review.topic}</Chip>}
            </PersonRow>
          </figcaption>
        </figure>
      </Section>
    </div>
  );
}
