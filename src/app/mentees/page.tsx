import { CompareTable } from '@/components/organisms/CompareTable/CompareTable';
import { EndCtaMap } from '@/components/organisms/EndCtaMap/EndCtaMap';
import { Faq } from '@/components/organisms/Faq/Faq';
import { MeetGlobe } from '@/components/organisms/MeetGlobe/MeetGlobe';
import { MenteeHero } from '@/components/organisms/MenteeHero/MenteeHero';
import { MenteeSteps } from '@/components/organisms/MenteeSteps/MenteeSteps';
import { MentorRow } from '@/components/organisms/MentorRow/MentorRow';
import { ReviewMarquee } from '@/components/organisms/ReviewMarquee/ReviewMarquee';
import { Section } from '@/components/organisms/Section/Section';
import { shownStats, StatGrid } from '@/components/organisms/StatGrid/StatGrid';
import { ToolCards } from '@/components/organisms/ToolCards/ToolCards';
import { SiteLayout } from '@/components/templates/SiteLayout/SiteLayout';
import { FAQS } from '@/content/faq';
import { MENTEE_SEARCH, MENTEE_STATS } from '@/content/mentees';
import { TOOLS } from '@/content/tools';
import { readMentors, readReviews, readStats, readStories } from '@/lib/backend';
import { shownMentors, toFaces } from '@/lib/mentors';
import { pageMetadata } from '@/lib/seo/pageMetadata';

export const metadata = pageMetadata('mentee');

export default async function MenteesPage() {
  const [stats, mentors, reviews] = await Promise.all([readStats(), readMentors(), readReviews()]);
  const stories = await readStories(shownMentors(mentors));
  return (
    <SiteLayout active="mentee">
      <MenteeHero stats={stats} mentors={mentors} />
      <MeetGlobe mentors={mentors} />
      {shownStats(stats, MENTEE_STATS).length > 0 && (
        <Section
          ground="fade"
          size="sm"
          titleWidth={20}
          title="A growing community with big conversations."
        >
          <StatGrid stats={stats} items={MENTEE_STATS} />
        </Section>
      )}
      <MentorRow
        size="sm"
        mentors={stories}
        title="Mentors you can book now"
        lead="Students and grads at the schools on your list. Your first session with any of them is free."
      />
      <MenteeSteps mentors={mentors} />
      <ReviewMarquee reviews={reviews} rows={2} />
      <CompareTable mentors={mentors} />
      <ToolCards
        tools={TOOLS}
        lead="Free tools to plan your applications, built for students applying abroad."
      />
      <Faq page="mentee" {...FAQS.mentee} />
      <div className="site-wrap site-end">
        <EndCtaMap
          title={['You don’t have to figure it all out', { text: 'alone.', tone: 'mint' }]}
          lead="Find someone who’s been there. Ask the questions. Take your next step."
          people={toFaces(mentors)}
          search={{ ...MENTEE_SEARCH, cta: 'Find your mentor' }}
        />
      </div>
    </SiteLayout>
  );
}
