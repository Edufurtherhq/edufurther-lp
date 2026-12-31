import { useId } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { Looping } from '@/components/atoms/Looping/Looping';
import { ProofLine } from '@/components/molecules/ProofLine/ProofLine';
import { ProofPill } from '@/components/molecules/ProofPill/ProofPill';
import { SectionHeader } from '@/components/molecules/SectionHeader/SectionHeader';
import { APPLY, FREE_TO_JOIN, HOW_ID } from '@/content/mentors';
import { STATS } from '@/content/stats';
import { cta } from '@/lib/analytics/ctaClicks';
import type { Mentor, Review } from '@/lib/backend';
import { statText, type SiteStats } from '@/lib/format';
import { signup } from '@/lib/links';
import { busiest, studyAt, toFaces } from '@/lib/mentors';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import { MentorFeed } from './MentorFeed';
import styles from './MentorHero.module.css';

type MentorHeroProps = {
  stats: SiteStats | null;
  mentors: readonly Mentor[];
  reviews: readonly Review[];
};

export function MentorHero({ stats, mentors, reviews }: MentorHeroProps) {
  const id = useId();
  // The browser gets only what it draws.
  const people = busiest(mentors, reviews).map(({ mentor, review }) => ({
    handle: mentor.handle,
    name: mentor.name,
    initials: mentor.initials,
    photo: mentor.photo,
    study: studyAt(mentor),
    sessions: mentor.sessions,
    reviews: mentor.reviews,
    rating: mentor.rating,
    review: review && { author: review.author, quote: review.quote },
  }));
  return (
    <section aria-labelledby={id} className={cx('navy-grid', styles.hero)}>
      <Looping label="Mentor activity" buttonClassName={styles.pause}>
        <div aria-hidden="true" className={cx('motion-loop', styles.glow)} />
        <div className={cx('site-wrap cols-2', styles.columns)}>
          <div className="hero-words">
            {mentors.length > 0 && (
              <div className="motion-rise">
                <ProofPill people={toFaces(mentors)} tone="dark">
                  <ProofLine claim={statText(stats, STATS.menteeCommunity)} stats={stats} />
                </ProofPill>
              </div>
            )}
            <SectionHeader
              as="h1"
              id={id}
              tone="dark"
              leadWidth={540}
              title={['Be the person', { text: 'you wish you’d had.', tone: 'mint' }]}
              lead="You’ve already been through the shortlists, the SOP drafts and the scholarship deadlines. Turn what you learned into one-on-one sessions that move someone else forward, on your own schedule."
            />
            <div className="button-row motion-rise" style={motionDelay(1)}>
              <Button
                variant="primary-on-dark"
                href={signup('mentor')}
                {...cta('hero_apply', 'signup_mentor')}
              >
                {APPLY}
              </Button>
              <Button
                variant="text-on-dark"
                icon="arrow_downward"
                href={`#${HOW_ID}`}
                {...cta('hero_how', 'page')}
              >
                See how it works
              </Button>
            </div>
            <p className={cx('motion-rise', styles.note)} style={motionDelay(1.15)}>
              {FREE_TO_JOIN}
            </p>
          </div>
          <div className={cx('motion-rise', styles.feed)} style={motionDelay(0.6)}>
            <MentorFeed people={people} />
          </div>
        </div>
      </Looping>
    </section>
  );
}
