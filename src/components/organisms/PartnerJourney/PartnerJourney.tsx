import { JOURNEY } from '@/content/partners';
import { JOURNEY_ID } from '@/lib/links';
import { Section } from '../Section/Section';
import { InfoSessionScene, ListedScene, RequirementsScene, StudentMentorScene } from './scenes';
import { StageTabs } from './StageTabs';

const EYEBROW = 'Where you come in';

/** Where students are on the way, and what a partner can do for them there. */
export const PartnerJourney = () => (
  <Section
    id={JOURNEY_ID}
    eyebrow={EYEBROW}
    title={['Meet students at the moment', { text: 'they’re deciding.', tone: 'action' }]}
    leadWidth={600}
    lead="Every student on EduFurther is somewhere on the road abroad. Here’s where your opportunity can make the difference."
  >
    <StageTabs
      label="Student journey"
      eyebrow={EYEBROW}
      stages={[
        { ...JOURNEY.exploring, scene: <ListedScene /> },
        { ...JOURNEY.shortlisting, scene: <InfoSessionScene /> },
        { ...JOURNEY.applying, scene: <RequirementsScene /> },
        { ...JOURNEY.leaving, scene: <StudentMentorScene /> },
      ]}
    />
  </Section>
);
