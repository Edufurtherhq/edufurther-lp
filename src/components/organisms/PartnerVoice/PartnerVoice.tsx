import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Chip } from '@/components/atoms/Chip/Chip';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import type { Review } from '@/lib/backend';
import { mentoredBy, tellingReview } from '@/lib/mentors';
import { initialsOf } from '@/lib/utils/initials';
import { Section } from '../Section/Section';
import styles from './PartnerVoice.module.css';

/** What a student took from a mentor, in their words. With no reviews it says nothing. */
export function PartnerVoice({ reviews }: { reviews: readonly Review[] }) {
  const review = tellingReview(reviews, /scholarship/i);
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
          <IconTile name="format_quote" size={64} iconSize={40} className={styles.mark} />
          <blockquote className={styles.quote}>
            <p>{review.quote}</p>
          </blockquote>
          <figcaption className={styles.who}>
            <Avatar initials={initialsOf(first, last)} alt="" tone="blue" />
            <span className={styles.name}>
              <b>{review.author}</b>
              <span>{mentoredBy(review)}</span>
            </span>
            {review.topic && <Chip tone="soft">{review.topic}</Chip>}
          </figcaption>
        </figure>
      </Section>
    </div>
  );
}
