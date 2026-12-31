import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Button } from '@/components/atoms/Button/Button';
import { Chip } from '@/components/atoms/Chip/Chip';
import { RouteMap } from '@/components/molecules/RouteMap/RouteMap';
import { WAY_IN } from '@/content/home';
import { FREE_TO_START } from '@/content/stats';
import { MAP_ORIGIN, TALKS } from '@/content/talks';
import { cta } from '@/lib/analytics/ctaClicks';
import type { Mentor } from '@/lib/backend';
import type { SiteStats } from '@/lib/format';
import { pagePath } from '@/lib/links';
import { toTravellers } from '@/lib/mentors';
import { cx } from '@/lib/utils/cx';
import { SplitHero } from '../SplitHero/SplitHero';
import styles from './HomeHero.module.css';

type HomeHeroProps = {
  stats: SiteStats | null;
  /** For the row of faces, and the map. */
  mentors: readonly Mentor[];
};

const { asks, answers } = TALKS.home;

export function HomeHero({ stats, mentors }: HomeHeroProps) {
  return (
    <SplitHero
      stats={stats}
      mentors={mentors}
      title={[
        'Every journey abroad starts with',
        { text: 'one good conversation.', tone: 'action' },
      ]}
      lead="EduFurther brings ambitious students together with people who’ve navigated the journey, and organizations working to make international education more accessible. Find guidance, share experience and discover opportunities to move forward."
      buttons={
        <>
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
        </>
      }
      note={FREE_TO_START}
    >
      <div className={styles.map}>
        <RouteMap people={toTravellers(mentors)} origin={MAP_ORIGIN}>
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
    </SplitHero>
  );
}
