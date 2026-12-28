import { useId, type CSSProperties } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Button } from '@/components/atoms/Button/Button';
import { Chip } from '@/components/atoms/Chip/Chip';
import type { StackPerson } from '@/components/molecules/AvatarStack/AvatarStack';
import { CheckLine } from '@/components/molecules/CheckLine/CheckLine';
import { ProofPill } from '@/components/molecules/ProofPill/ProofPill';
import { RouteMap } from '@/components/molecules/RouteMap/RouteMap';
import { SectionHeader } from '@/components/molecules/SectionHeader/SectionHeader';
import { cta } from '@/lib/analytics/ctaClicks';
import { figureText, statFigure, type SiteStats } from '@/lib/format';
import { pagePath } from '@/lib/links';
import type { Traveller } from '@/lib/routeMap';
import { cx } from '@/lib/utils/cx';
import styles from './HomeHero.module.css';

type HomeHeroProps = {
  stats: SiteStats | null;
  /** For the row of faces. */
  faces: readonly StackPerson[];
  /** For the map. */
  travellers: readonly Traveller[];
};

const after = (seconds: number) => ({ '--motion-delay': `${seconds}s` }) as CSSProperties;

/** What the faces stand for: our numbers, or plain words while they are too small to show. */
function proof(stats: SiteStats | null) {
  const members = statFigure(stats, 'communityMembers');
  const rating = statFigure(stats, 'averageRating');
  const said = [
    members && `${figureText(members)} community members`,
    rating && `${figureText(rating)}/5 average mentor rating`,
  ].filter(Boolean);
  return said.join(' · ') || 'Mentors who’ve navigated the journey';
}

export function HomeHero({ stats, faces, travellers }: HomeHeroProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={styles.hero}>
      <div className={cx('site-wrap', styles.columns)}>
        <div className={styles.words}>
          {faces.length > 0 && (
            <div className="motion-rise">
              <ProofPill people={faces}>{proof(stats)}</ProofPill>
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
          <div className={cx('motion-rise', styles.actions)} style={after(0.95)}>
            <Button href={pagePath('mentee')} {...cta('hero_find_mentor', 'page')}>
              Find a mentor
            </Button>
            <Button
              variant="secondary"
              href={pagePath('mentor')}
              {...cta('hero_become_mentor', 'page')}
            >
              Become a mentor
            </Button>
          </div>
          <div className="motion-rise" style={after(1.05)}>
            <CheckLine>Free to sign up. Your first session is free.</CheckLine>
          </div>
        </div>
        <div className={cx('motion-rise', styles.map)} style={after(0.3)}>
          <RouteMap people={travellers} origin="You, in Lagos" />
          {/* A scene, not real people. */}
          <div aria-hidden="true">
            <div className={cx('motion-rise', styles.bubble, styles.asks)} style={after(1.4)}>
              <p className={styles.who}>
                <Avatar initials="AO" alt="" size={34} />
                Student · Lagos
              </p>
              <p>Which schools actually fund international students?</p>
            </div>
            <div className={cx('motion-rise', styles.bubble, styles.answers)} style={after(2.4)}>
              <p className={styles.who}>
                <Avatar initials="TF" alt="" size={34} />
                Mentor · Bristol
                <Chip tone="live" size="sm">
                  Live
                </Chip>
              </p>
              <p>Let’s look at your profile first. I’ll share the shortlist that worked for me.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
