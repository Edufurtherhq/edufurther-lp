import { useId } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Button } from '@/components/atoms/Button/Button';
import { Chip } from '@/components/atoms/Chip/Chip';
import { CheckLine } from '@/components/molecules/CheckLine/CheckLine';
import { ProofPill } from '@/components/molecules/ProofPill/ProofPill';
import { RouteMap } from '@/components/molecules/RouteMap/RouteMap';
import { SectionHeader } from '@/components/molecules/SectionHeader/SectionHeader';
import { WAY_IN } from '@/content/home';
import { PROOF_IN_WORDS, STATS } from '@/content/stats';
import { TALKS } from '@/content/talks';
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
  const members = statFigure(stats, STATS.members.key);
  const rating = statFigure(stats, STATS.rating.key);
  const said = [
    members && `${figureText(members)} ${STATS.members.label}`,
    rating && `${figureText(rating)}/5 ${STATS.rating.label}`,
  ].filter(Boolean);
  return said.join(' · ') || PROOF_IN_WORDS;
}

const { asks, answers } = TALKS.home;

export function HomeHero({ stats, mentors }: HomeHeroProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={cx('grid-ground', styles.hero)}>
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
          <div className="button-row motion-rise" style={motionDelay(0.95)}>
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
                  <Avatar initials={asks.initials} alt="" size={30} />
                  {asks.who}
                </p>
                <p>{asks.says}</p>
              </div>
              <div className={cx('motion-loop motion-float', styles.bubble, styles.answers)}>
                <p className={styles.who}>
                  <Avatar initials={answers.initials} alt="" size={30} tone="blue" />
                  {answers.who}
                  <Chip tone="live" size="sm">
                    Live
                  </Chip>
                </p>
                <p>{answers.says}</p>
              </div>
            </div>
          </RouteMap>
        </div>
      </div>
    </section>
  );
}
