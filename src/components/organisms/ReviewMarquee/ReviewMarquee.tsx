import { Marquee } from '@/components/molecules/Marquee/Marquee';
import { ReviewCard } from '@/components/molecules/ReviewCard/ReviewCard';
import type { Review } from '@/lib/backend';
import { atLeast, MINIMUMS } from '@/lib/format';
import { cx } from '@/lib/utils/cx';
import { Section, type SectionProps } from '../Section/Section';
import styles from './ReviewMarquee.module.css';

type ReviewMarqueeProps = Partial<Pick<SectionProps, 'eyebrow' | 'title'>> & {
  reviews: readonly Review[];
  rows?: 1 | 2;
  /** Where they come from, under them. */
  source?: string;
};

/** What mentees said, passing by in one row or two going opposite ways. */
export function ReviewMarquee({
  reviews,
  rows = 1,
  source,
  eyebrow = 'Straight from mentees',
  title = ['What they said', { text: 'after the call.', tone: 'mint' }],
}: ReviewMarqueeProps) {
  // Two rows need enough for each, or the same few people pass twice over.
  const second = atLeast(MINIMUMS.reviews, rows === 2 ? reviews.filter((_, i) => i % 2 === 1) : []);
  const first = second.length > 0 ? reviews.filter((_, i) => i % 2 === 0) : reviews;
  if (reviews.length === 0) return null;
  const cards = (list: readonly Review[]) => list.map((r) => <ReviewCard key={r.id} review={r} />);
  return (
    <Section ground="navy" size="sm" bleed eyebrow={eyebrow} title={title}>
      <div className={styles.rows}>
        <Marquee label="What mentees said" speed={70} fade={false}>
          {cards(first)}
        </Marquee>
        {second.length > 0 && (
          <Marquee label="More of what mentees said" speed={80} reverse fade={false}>
            {cards(second)}
          </Marquee>
        )}
      </div>
      {source && <p className={cx('site-wrap', styles.source)}>{source}</p>}
    </Section>
  );
}
