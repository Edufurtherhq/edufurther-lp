import { useId } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { Looping } from '@/components/atoms/Looping/Looping';
import { ProofLine } from '@/components/molecules/ProofLine/ProofLine';
import { ProofPill } from '@/components/molecules/ProofPill/ProofPill';
import { SectionHeader } from '@/components/molecules/SectionHeader/SectionHeader';
import { FREE_TO_JOIN } from '@/content/mentors';
import { STATS } from '@/content/stats';
import { cta } from '@/lib/analytics/ctaClicks';
import type { Mentor, Review } from '@/lib/backend';
import { figureText, statFigure, type SiteStats } from '@/lib/format';
import { signup } from '@/lib/links';
import { busiest, toFaces } from '@/lib/mentors';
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
  const mentees = statFigure(stats, STATS.mentees.key);
  return (
    <section aria-labelledby={id} className={cx('own-grid', styles.hero)}>
      <Looping label="Mentor activity" buttonClassName={styles.pause}>
        <div aria-hidden="true" className={cx('motion-loop', styles.glow)} />
        <div className={cx('site-wrap cols-2', styles.columns)}>
          <div className={styles.words}>
            {mentors.length > 0 && (
              <div className="motion-rise">
                <ProofPill people={toFaces(mentors)} tone="dark">
                  <ProofLine
                    claim={mentees && `${figureText(mentees)} mentee community`}
                    stats={stats}
                  />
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
                Apply to mentor
              </Button>
            </div>
            <p className={cx('motion-rise', styles.note)} style={motionDelay(1.15)}>
              {FREE_TO_JOIN}
            </p>
          </div>
          <div className={cx('motion-rise', styles.feed)} style={motionDelay(0.6)}>
            <MentorFeed mentor={busiest(mentors)} reviews={reviews} />
          </div>
        </div>
      </Looping>
    </section>
  );
}
