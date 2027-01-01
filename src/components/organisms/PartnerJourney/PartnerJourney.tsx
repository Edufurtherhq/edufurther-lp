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
    title={['Be there at the stage', { text: 'you can help most.', tone: 'action' }]}
    leadWidth={600}
    lead="Students need different help at each stage. Here’s what you could do."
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
