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
      title={['Your next great applicant is already', { text: 'getting ready.', tone: 'action' }]}
      lead="EduFurther is where ambitious students prepare for grad school abroad, with mentors who’ve made the journey. Universities, scholarship bodies and education organizations partner with us to reach them while they’re still deciding."
      buttons={
        <>
          <Button size="pill" arrow href={partnerForm()} {...cta('hero_partner', 'page')}>
            {WAY_IN.partner}
          </Button>
          <Button
            variant="secondary-outlined"
            size="pill"
            href={`#${JOURNEY_ID}`}
            {...cta('hero_journey', 'page')}
          >
            See where you come in
          </Button>
        </>
      }
      note={BEFORE_YOU_WRITE}
    >
      <StudentBoard />
    </SplitHero>
  );
}
