import { useId } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { CheckLine } from '@/components/molecules/CheckLine/CheckLine';
import { communityProof } from '@/components/molecules/ProofLine/communityProof';
import { ProofPill } from '@/components/molecules/ProofPill/ProofPill';
import { SectionHeader } from '@/components/molecules/SectionHeader/SectionHeader';
import { WAY_IN } from '@/content/home';
import { NO_ACCOUNT } from '@/content/partners';
import { cta } from '@/lib/analytics/ctaClicks';
import type { Mentor } from '@/lib/backend';
import type { SiteStats } from '@/lib/format';
import { partnerForm } from '@/lib/links';
import { toFaces } from '@/lib/mentors';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import { StudentBoard } from './StudentBoard';
import styles from './PartnerHero.module.css';

type PartnerHeroProps = { stats: SiteStats | null; mentors: readonly Mentor[] };

export function PartnerHero({ stats, mentors }: PartnerHeroProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={cx('grid-ground', styles.hero)}>
      <div className={cx('site-wrap cols-2', styles.columns)}>
        <div className="hero-words">
          {mentors.length > 0 && (
            <div className="motion-rise">
              <ProofPill people={toFaces(mentors)}>{communityProof(stats)}</ProofPill>
            </div>
          )}
          <SectionHeader
            as="h1"
            id={id}
            titleWidth={13}
            leadWidth={540}
            title={[
              'Your next great applicant is already',
              { text: 'getting ready.', tone: 'action' },
            ]}
            lead="EduFurther is where ambitious students prepare for grad school abroad, with mentors who’ve made the journey. Universities, scholarship bodies and education organizations partner with us to reach them while they’re still deciding."
          />
          <div className="button-row motion-rise" style={motionDelay(0.95)}>
            <Button size="pill" arrow href={partnerForm()} {...cta('hero_partner', 'page')}>
              {WAY_IN.partner}
            </Button>
          </div>
          <div className="motion-rise" style={motionDelay(1.05)}>
            <CheckLine>{NO_ACCOUNT}</CheckLine>
          </div>
        </div>
        <div className="motion-rise" style={motionDelay(0.3)}>
          <StudentBoard />
        </div>
      </div>
    </section>
  );
}
