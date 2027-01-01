import { Button } from '@/components/atoms/Button/Button';
import { WAY_IN } from '@/content/home';
import { BEFORE_YOU_WRITE } from '@/content/partners';
import { cta } from '@/lib/analytics/ctaClicks';
import type { Mentor } from '@/lib/backend';
import type { SiteStats } from '@/lib/format';
import { JOURNEY_ID, partnerForm } from '@/lib/links';
import { SplitHero } from '../SplitHero/SplitHero';
import { StudentBoard } from './StudentBoard';

type PartnerHeroProps = { stats: SiteStats | null; mentors: readonly Mentor[] };

export function PartnerHero({ stats, mentors }: PartnerHeroProps) {
  return (
    <SplitHero
      stats={stats}
      mentors={mentors}
      titleWidth={13}
      leadWidth={540}
      title={['Getting a student to grad school', { text: 'takes all of us.', tone: 'action' }]}
      lead="Students come to EduFurther for advice from mentors who’ve made the journey. We want to work with universities, funders, employers, nonprofits and communities, so more students get that help."
      buttons={
        <>
          <Button size="pill" arrow href={partnerForm()} {...cta('hero_partner', 'page')}>
            {WAY_IN.partner}
          </Button>
          <Button
            variant="white"
            size="pill"
            href={`#${JOURNEY_ID}`}
            {...cta('hero_journey', 'page')}
          >
            See how you can help
          </Button>
        </>
      }
      note={BEFORE_YOU_WRITE}
    >
      <StudentBoard />
    </SplitHero>
  );
}
