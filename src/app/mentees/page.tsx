import { Button } from '@/components/atoms/Button/Button';
import { BringAnything } from '@/components/organisms/BringAnything/BringAnything';
import { CompareTable } from '@/components/organisms/CompareTable/CompareTable';
import { EndCtaMap } from '@/components/organisms/EndCtaMap/EndCtaMap';
import { Faq } from '@/components/organisms/Faq/Faq';
import { MeetGlobe } from '@/components/organisms/MeetGlobe/MeetGlobe';
import { MenteeHero } from '@/components/organisms/MenteeHero/MenteeHero';
import { MenteeIntro } from '@/components/organisms/MenteeIntro/MenteeIntro';
import { MenteeSteps } from '@/components/organisms/MenteeSteps/MenteeSteps';
import { MentorRow } from '@/components/organisms/MentorRow/MentorRow';
import { ProblemBrowser } from '@/components/organisms/ProblemBrowser/ProblemBrowser';
import { ReviewMarquee } from '@/components/organisms/ReviewMarquee/ReviewMarquee';
import { StatGrid } from '@/components/organisms/StatGrid/StatGrid';
import { ToolCards } from '@/components/organisms/ToolCards/ToolCards';
import { UniversityStrip } from '@/components/organisms/UniversityStrip/UniversityStrip';
import { ZoomStage } from '@/components/organisms/ZoomStage/ZoomStage';
import { SiteLayout } from '@/components/templates/SiteLayout/SiteLayout';
import { FAQS } from '@/content/faq';
import { FIND_YOUR_MENTOR, OUR_SCHOOLS } from '@/content/home';
import { MENTEE_SEARCH, MENTEE_STATS } from '@/content/mentees';
import { TRY_IT } from '@/content/tools';
import { cta } from '@/lib/analytics/ctaClicks';
import { readMentors, readReviews, readSchools, readStats, readStories } from '@/lib/backend';
import { menteesIntroOn } from '@/lib/config/env';
import { explore } from '@/lib/links';
import { isFreeSoon, shownMentors, toFaces } from '@/lib/mentors';
import { pageMetadata } from '@/lib/seo/pageMetadata';

export const metadata = pageMetadata('mentee');

export default async function MenteesPage() {
  const [stats, mentors, schools, reviews] = await Promise.all([
    readStats(),
    readMentors(),
    readSchools(),
    readReviews(),
  ]);
  const stories = await readStories(shownMentors(mentors.filter((mentor) => isFreeSoon(mentor))));
  return (
    <SiteLayout active="mentee">
      {/* Right before the title, which waits for it. */}
      {menteesIntroOn() && <MenteeIntro />}
      <MenteeHero stats={stats} mentors={mentors} />
      <MeetGlobe mentors={mentors} />
      <StatGrid
        ground="fade"
        size="sm"
        titleWidth={18}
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
        leadWidth={760}
      />
      {/* Its words go on from the mentors above, when there are any. */}
      <UniversityStrip
        place={stories.length > 0 ? 'follows' : undefined}
        heading={stories.length > 0 ? 'And they’ve been where you want to go' : OUR_SCHOOLS}
        schools={schools}
      >
        <Button href={explore()} {...cta('mentees_browse', 'explore')}>
          Browse all mentors
        </Button>
      </UniversityStrip>
      <MenteeSteps mentors={mentors} />
      <ReviewMarquee
        reviews={reviews}
        rows={2}
        source="Reviews written by mentees after their sessions on EduFurther."
      />
      <CompareTable mentors={mentors} />
      <ToolCards
        go={TRY_IT}
        lead="Free tools to plan your applications, built for students applying abroad."
        leadWidth={760}
      />
      <Faq page="mentee" size="sm" {...FAQS.mentee} />
      <EndCtaMap
        title={['You don’t have to figure it all out', { text: 'alone.', tone: 'mint' }]}
        people={toFaces(mentors)}
        search={{ ...MENTEE_SEARCH, cta: FIND_YOUR_MENTOR }}
      />
    </SiteLayout>
  );
}
