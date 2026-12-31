import { EndCtaRings } from '@/components/organisms/EndCtaRings/EndCtaRings';
import { Faq } from '@/components/organisms/Faq/Faq';
import { FitList } from '@/components/organisms/FitList/FitList';
import { GoodCompany } from '@/components/organisms/GoodCompany/GoodCompany';
import { MentorBenefits } from '@/components/organisms/MentorBenefits/MentorBenefits';
import { MentorHero } from '@/components/organisms/MentorHero/MentorHero';
import { MentorSteps } from '@/components/organisms/MentorSteps/MentorSteps';
import { MentorToolkit } from '@/components/organisms/MentorToolkit/MentorToolkit';
import { ReviewMarquee } from '@/components/organisms/ReviewMarquee/ReviewMarquee';
import { SoundFamiliar } from '@/components/organisms/SoundFamiliar/SoundFamiliar';
import { StatGrid } from '@/components/organisms/StatGrid/StatGrid';
import { StoryMap } from '@/components/organisms/StoryMap/StoryMap';
import { UniversityStrip } from '@/components/organisms/UniversityStrip/UniversityStrip';
import { SiteLayout } from '@/components/templates/SiteLayout/SiteLayout';
import { FAQS } from '@/content/faq';
import { OUR_SCHOOLS } from '@/content/home';
import { MENTOR_STATS } from '@/content/mentors';
import { readMentors, readReviews, readSchools, readStats, readStories } from '@/lib/backend';
import { formOn, siteUrl } from '@/lib/config/env';
import { shownMentors } from '@/lib/mentors';
import { pageMetadata } from '@/lib/seo/pageMetadata';

export const metadata = pageMetadata('mentor');

export default async function MentorsPage() {
  const [stats, mentors, schools, reviews] = await Promise.all([
    readStats(),
    readMentors(),
    readSchools(),
    readReviews(),
  ]);
  const stories = await readStories(shownMentors(mentors));
  return (
    <SiteLayout active="mentor">
      <MentorHero stats={stats} mentors={mentors} reviews={reviews} />
      <StatGrid
        variant="card"
        ground="pale"
        size="md"
        titleWidth={15}
        eyebrow="The ripple effect"
        title={['Every conversation', { text: 'moves someone forward.', tone: 'action' }]}
        leadAt="beside"
        lead="Every number here started with a mentor saying yes to one hour. This is what that adds up to."
        stats={stats}
        items={MENTOR_STATS}
      />
      <SoundFamiliar />
      <StoryMap />
      <FitList />
      <MentorBenefits mentors={mentors} reviews={reviews} paid={formOn('paid_interest')} />
      <MentorSteps />
      <MentorToolkit />
      <GoodCompany
        listed={mentors}
        mentors={stories}
        invite={formOn('nomination') ? siteUrl().origin : null}
      />
      <UniversityStrip follows heading={OUR_SCHOOLS} schools={schools} />
      <ReviewMarquee
        reviews={reviews}
        rows={2}
        eyebrow="Why it matters"
        title={['Mentees remember', { text: 'who helped them.', tone: 'mint' }]}
      />
      <Faq page="mentor" {...FAQS.mentor} />
      <EndCtaRings />
    </SiteLayout>
  );
}
