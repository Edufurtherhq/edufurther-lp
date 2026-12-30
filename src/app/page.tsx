import Link from 'next/link';
import { Button } from '@/components/atoms/Button/Button';
import { RowArrows } from '@/components/molecules/RowArrows/RowArrows';
import { DoorCards } from '@/components/organisms/DoorCards/DoorCards';
import { Faq } from '@/components/organisms/Faq/Faq';
import { EndCtaMap } from '@/components/organisms/EndCtaMap/EndCtaMap';
import { HomeHero } from '@/components/organisms/HomeHero/HomeHero';
import { MENTOR_ROW_ID, MentorRow } from '@/components/organisms/MentorRow/MentorRow';
import { ReviewMarquee } from '@/components/organisms/ReviewMarquee/ReviewMarquee';
import { Section } from '@/components/organisms/Section/Section';
import { shownStats, StatGrid } from '@/components/organisms/StatGrid/StatGrid';
import { StoryChapters } from '@/components/organisms/StoryChapters/StoryChapters';
import { ToolCards } from '@/components/organisms/ToolCards/ToolCards';
import { UniversityStrip } from '@/components/organisms/UniversityStrip/UniversityStrip';
import { SiteLayout } from '@/components/templates/SiteLayout/SiteLayout';
import { FAQS } from '@/content/faq';
import { DOORS, HOME_SEARCH, HOME_STATS, WAY_IN } from '@/content/home';
import { TOOLS } from '@/content/tools';
import { cta } from '@/lib/analytics/ctaClicks';
import { readMentors, readReviews, readSchools, readStats, readStories } from '@/lib/backend';
import { figureText, statFigure } from '@/lib/format';
import { explore, pagePath } from '@/lib/links';
import { shownMentors, toFaces } from '@/lib/mentors';
import { pageMetadata } from '@/lib/seo/pageMetadata';

export const metadata = pageMetadata('home');

export default async function HomePage() {
  const [stats, mentors, schools, reviews] = await Promise.all([
    readStats(),
    readMentors(),
    readSchools(),
    readReviews(),
  ]);
  const stories = await readStories(shownMentors(mentors));
  const countries = statFigure(stats, 'mentorCountries');
  const doors = DOORS.map((door) =>
    door.to === 'mentee' && countries
      ? { ...door, checks: [...door.checks, `Mentors across ${figureText(countries)} countries`] }
      : door,
  );
  return (
    <SiteLayout active="home">
      <HomeHero stats={stats} mentors={mentors} />
      <Section
        ground="navy"
        eyebrow="The EduFurther story"
        title={[
          'Every journey abroad is a story.',
          { text: 'Here’s how ours usually goes.', tone: 'muted' },
        ]}
        leadAt="column"
        lead="Follow Amaka from a late-night search to a plan, and one day, to helping the next student through it."
      >
        <StoryChapters />
      </Section>
      <Section
        eyebrow="Pick your door"
        title={[
          'Wherever you are in the story,',
          { text: 'there’s a place for you.', tone: 'action' },
        ]}
        titleWidth={15}
        leadAt="beside"
        lead="EduFurther works because three kinds of people show up for each other."
      >
        <DoorCards doors={doors} />
      </Section>
      {shownStats(stats, HOME_STATS).length > 0 && (
        <Section
          ground="action"
          size="md"
          titleWidth={16}
          title={['A growing community with', { text: 'big conversations.', tone: 'mint' }]}
        >
          <StatGrid stats={stats} items={HOME_STATS} />
        </Section>
      )}
      {stories.length > 0 && (
        <Section
          bleed
          eyebrow="The community"
          title={['Different journeys.', { text: 'Shared experiences.', tone: 'action' }]}
          lead="Every mentor has a story. Different countries, universities, disciplines and routes to getting there. What connects them is a willingness to help someone else navigate the journey."
          aside={
            <div className="button-row">
              <RowArrows rowId={MENTOR_ROW_ID} label="mentors" />
              <Button
                variant="dark"
                size="pill"
                href={explore()}
                {...cta('community_mentors', 'explore')}
              >
                Meet our mentors
              </Button>
            </div>
          }
        >
          <MentorRow mentors={stories} />
        </Section>
      )}
      <UniversityStrip heading="Our mentors study and work at" schools={schools} />
      {reviews.length > 0 && (
        <Section
          ground="navy"
          size="sm"
          bleed
          eyebrow="Straight from mentees"
          title={['What they said', { text: 'after the call.', tone: 'mint' }]}
        >
          <ReviewMarquee reviews={reviews} />
        </Section>
      )}
      <Section
        size="sm"
        eyebrow="Free resources"
        title="Not ready to book? Start here."
        lead="Sometimes you need a conversation. Sometimes you need the right resource to get started."
      >
        <ToolCards tools={TOOLS} />
      </Section>
      <Faq page="home" {...FAQS.home} />
      <div className="site-wrap site-end">
        <EndCtaMap
          title={['Your story starts with', { text: 'one conversation.', tone: 'mint' }]}
          lead="Find someone who’s been there. Ask the questions. Take your next step."
          people={toFaces(mentors)}
          search={HOME_SEARCH}
        >
          Studied abroad?{' '}
          <Link href={pagePath('mentor')} {...cta('end_become_mentor', 'page')}>
            {WAY_IN.mentor}
          </Link>
        </EndCtaMap>
      </div>
    </SiteLayout>
  );
}
