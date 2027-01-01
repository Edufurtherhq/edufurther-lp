import { PartnerGap } from '@/components/organisms/PartnerGap/PartnerGap';
import { PartnerHero } from '@/components/organisms/PartnerHero/PartnerHero';
import { PartnerJourney } from '@/components/organisms/PartnerJourney/PartnerJourney';
import { PartnerSteps } from '@/components/organisms/PartnerSteps/PartnerSteps';
import { PartnerTalk } from '@/components/organisms/PartnerTalk/PartnerTalk';
import { PartnerVoice } from '@/components/organisms/PartnerVoice/PartnerVoice';
import { PartnerWays } from '@/components/organisms/PartnerWays/PartnerWays';
import { StatGrid } from '@/components/organisms/StatGrid/StatGrid';
import { UniversityStrip } from '@/components/organisms/UniversityStrip/UniversityStrip';
import { SiteLayout } from '@/components/templates/SiteLayout/SiteLayout';
import { HOME_STATS, OUR_SCHOOLS } from '@/content/home';
import { readMentors, readReviews, readSchools, readStats } from '@/lib/backend';
import { formOn } from '@/lib/config/env';
import { pageMetadata } from '@/lib/seo/pageMetadata';

export const metadata = pageMetadata('partner');

export default async function PartnersPage() {
  const [stats, mentors, schools, reviews] = await Promise.all([
    readStats(),
    readMentors(),
    readSchools(),
    readReviews(),
  ]);
  return (
    <SiteLayout active="partner">
      <PartnerHero stats={stats} mentors={mentors} />
      <PartnerGap />
      <PartnerJourney />
      <PartnerWays />
      <StatGrid
        ground="action"
        size="md"
        titleWidth={16}
        title={['A community that’s', { text: 'already helping.', tone: 'mint' }]}
        stats={stats}
        items={HOME_STATS}
      />
      <UniversityStrip heading={OUR_SCHOOLS} schools={schools} />
      <PartnerVoice reviews={reviews} />
      <PartnerSteps />
      <PartnerTalk form={formOn('partner')} />
    </SiteLayout>
  );
}
