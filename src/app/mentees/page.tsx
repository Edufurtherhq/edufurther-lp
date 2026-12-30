import { BringAnything } from '@/components/organisms/BringAnything/BringAnything';
import { CompareTable } from '@/components/organisms/CompareTable/CompareTable';
import { EndCtaMap } from '@/components/organisms/EndCtaMap/EndCtaMap';
import { Faq } from '@/components/organisms/Faq/Faq';
import { MeetGlobe } from '@/components/organisms/MeetGlobe/MeetGlobe';
import { MenteeHero } from '@/components/organisms/MenteeHero/MenteeHero';
import { MenteeSteps } from '@/components/organisms/MenteeSteps/MenteeSteps';
import { MentorRow } from '@/components/organisms/MentorRow/MentorRow';
import { ProblemBrowser } from '@/components/organisms/ProblemBrowser/ProblemBrowser';
import { ReviewMarquee } from '@/components/organisms/ReviewMarquee/ReviewMarquee';
import { StatGrid } from '@/components/organisms/StatGrid/StatGrid';
import { ToolCards } from '@/components/organisms/ToolCards/ToolCards';
import { ZoomStage } from '@/components/organisms/ZoomStage/ZoomStage';
import { SiteLayout } from '@/components/templates/SiteLayout/SiteLayout';
import { FAQS } from '@/content/faq';
import { FIND_YOUR_MENTOR } from '@/content/home';
import { MENTEE_SEARCH, MENTEE_STATS } from '@/content/mentees';
import { readMentors, readReviews, readStats, readStories } from '@/lib/backend';
import { isFreeSoon, shownMentors, toFaces } from '@/lib/mentors';
import { pageMetadata } from '@/lib/seo/pageMetadata';

export const metadata = pageMetadata('mentee');

export default async function MenteesPage() {
  const [stats, mentors, reviews] = await Promise.all([readStats(), readMentors(), readReviews()]);
  const stories = await readStories(shownMentors(mentors.filter((mentor) => isFreeSoon(mentor))));
  return (
    <SiteLayout active="mentee">
      <MenteeHero stats={stats} mentors={mentors} />
      <MeetGlobe mentors={mentors} />
      <StatGrid
        ground="fade"
        size="sm"
        titleWidth={20}
        title="A growing community with big conversations."
        stats={stats}
        items={MENTEE_STATS}
      />
      <ProblemBrowser />
      <ZoomStage />
      <BringAnything mentors={mentors} />
      <MentorRow
        size="sm"
        mentors={stories}
        title="Mentors you can book now"
        lead="Students and grads at the schools on your list. Your first session with any of them is free."
      />
      <MenteeSteps mentors={mentors} />
      <ReviewMarquee reviews={reviews} rows={2} />
      <CompareTable mentors={mentors} />
      <ToolCards lead="Free tools to plan your applications, built for students applying abroad." />
      <Faq page="mentee" {...FAQS.mentee} />
      <EndCtaMap
        title={['You don’t have to figure it all out', { text: 'alone.', tone: 'mint' }]}
        people={toFaces(mentors)}
        search={{ ...MENTEE_SEARCH, cta: FIND_YOUR_MENTOR }}
      />
    </SiteLayout>
  );
}
