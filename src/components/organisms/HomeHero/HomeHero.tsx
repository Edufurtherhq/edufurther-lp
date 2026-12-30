import { useId } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Button } from '@/components/atoms/Button/Button';
import { Chip } from '@/components/atoms/Chip/Chip';
import { CheckLine } from '@/components/molecules/CheckLine/CheckLine';
import { ProofPill } from '@/components/molecules/ProofPill/ProofPill';
import { RouteMap } from '@/components/molecules/RouteMap/RouteMap';
import { SectionHeader } from '@/components/molecules/SectionHeader/SectionHeader';
import { HERO_STATS, WAY_IN } from '@/content/home';
import { cta } from '@/lib/analytics/ctaClicks';
import type { Mentor } from '@/lib/backend';
import { figureText, statFigure, type SiteStats } from '@/lib/format';
import { pagePath } from '@/lib/links';
import { toFaces, toTravellers } from '@/lib/mentors';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './HomeHero.module.css';

type HomeHeroProps = {
  stats: SiteStats | null;
  /** For the row of faces, and the map. */
  mentors: readonly Mentor[];
};

/** What the faces stand for: our numbers, or plain words while they are too small to show. */
function proof(stats: SiteStats | null) {
  const members = statFigure(stats, HERO_STATS.members.key);
  const rating = statFigure(stats, HERO_STATS.rating.key);
  const said = [
    members && `${figureText(members)} ${HERO_STATS.members.label}`,
    rating && `${figureText(rating)}/5 ${HERO_STATS.rating.label}`,
  ].filter(Boolean);
  return said.join(' · ') || 'Mentors who’ve navigated the journey';
}

export function HomeHero({ stats, mentors }: HomeHeroProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={styles.hero}>
      <div className={cx('site-wrap', styles.columns)}>
        <div className={styles.words}>
          {mentors.length > 0 && (
            <div className="motion-rise">
              <ProofPill people={toFaces(mentors)}>{proof(stats)}</ProofPill>
            </div>
          )}
          <SectionHeader
            as="h1"
            id={id}
            title={[
              'Every journey abroad starts with',
              { text: 'one good conversation.', tone: 'action' },
            ]}
            lead="EduFurther brings ambitious students together with people who’ve navigated the journey, and organisations working to make international education more accessible. Find guidance, share experience and discover opportunities to move forward."
          />
          <div className={cx('motion-rise', styles.actions)} style={motionDelay(0.95)}>
            <Button href={pagePath('mentee')} {...cta('hero_find_mentor', 'page')}>
              {WAY_IN.mentee}
            </Button>
            <Button
              variant="secondary"
              href={pagePath('mentor')}
              {...cta('hero_become_mentor', 'page')}
            >
              {WAY_IN.mentor}
            </Button>
          </div>
          <div className="motion-rise" style={motionDelay(1.05)}>
            <CheckLine>Free to sign up. Your first session is free.</CheckLine>
          </div>
        </div>
        <div className={cx('motion-rise', styles.map)} style={motionDelay(0.3)}>
          <RouteMap people={toTravellers(mentors)} origin="Amaka, in Lagos">
            {/* A scene, not real people. */}
            <div aria-hidden="true">
              <div className={cx('motion-loop motion-float', styles.bubble, styles.asks)}>
                <p className={styles.who}>
                  <Avatar initials="AO" alt="" size={30} />
                  Student · Lagos
                </p>
                <p>Which schools actually fund international students?</p>
              </div>
              <div className={cx('motion-loop motion-float', styles.bubble, styles.answers)}>
                <p className={styles.who}>
                  <Avatar initials="TF" alt="" size={30} tone="blue" />
                  Mentor · Bristol
                  <Chip tone="live" size="sm">
                    Live
                  </Chip>
                </p>
                <p>
                  Let’s look at your profile first. I’ll share the shortlist that worked for me.
                </p>
              </div>
            </div>
          </RouteMap>
        </div>
      </div>
    </section>
  );
}
