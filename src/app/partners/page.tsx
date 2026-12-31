import { PartnerGap } from '@/components/organisms/PartnerGap/PartnerGap';
import { PartnerHero } from '@/components/organisms/PartnerHero/PartnerHero';
import { PartnerSteps } from '@/components/organisms/PartnerSteps/PartnerSteps';
import { PartnerTalk } from '@/components/organisms/PartnerTalk/PartnerTalk';
import { PartnerWays } from '@/components/organisms/PartnerWays/PartnerWays';
import { SiteLayout } from '@/components/templates/SiteLayout/SiteLayout';
import { readMentors, readStats } from '@/lib/backend';
import { formOn } from '@/lib/config/env';
import { pageMetadata } from '@/lib/seo/pageMetadata';

export const metadata = pageMetadata('partner');

export default async function PartnersPage() {
  const [stats, mentors] = await Promise.all([readStats(), readMentors()]);
  return (
    <SiteLayout active="partner">
      <PartnerHero stats={stats} mentors={mentors} />
      <PartnerGap />
      <PartnerWays />
      <PartnerSteps />
      <PartnerTalk form={formOn('partner')} />
    </SiteLayout>
  );
}
