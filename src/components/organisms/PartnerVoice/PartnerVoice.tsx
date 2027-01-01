import { Chip } from '@/components/atoms/Chip/Chip';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { PersonRow } from '@/components/molecules/PersonRow/PersonRow';
import type { Review } from '@/lib/backend';
import { mentoredBy, tellingReview } from '@/lib/mentors';
import { initialsOf } from '@/lib/utils/initials';
import { Section } from '../Section/Section';
import styles from './PartnerVoice.module.css';

/** What partners can help with most: the review shown is about it. */
const ABOUT_FUNDING = /scholarship|fully funded/i;

/** What a student learned about funding from a mentor, in their words. With no such review it is not there. */
export function PartnerVoice({ reviews }: { reviews: readonly Review[] }) {
  const review = tellingReview(reviews, ABOUT_FUNDING);
  if (!review) return null;
  const [first = '', last] = review.author.split(' ');
  return (
    <div className={styles.section}>
      <Section
        ground="grid"
        layout="split"
        align="middle"
        eyebrow="In their words"
        title={['What one good conversation', { text: 'can do.', tone: 'action' }]}
        leadWidth={440}
        lead="A mentee’s own words about a session. With partners, more students can have one like it."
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
