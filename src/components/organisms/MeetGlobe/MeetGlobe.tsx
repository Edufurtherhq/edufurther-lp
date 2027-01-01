import { RouteMap } from '@/components/molecules/RouteMap/RouteMap';
import { MAP_ORIGIN } from '@/content/talks';
import type { Mentor } from '@/lib/backend';
import { toTravellers } from '@/lib/mentors';
import { cx } from '@/lib/utils/cx';
import { Section } from '../Section/Section';
import styles from './MeetGlobe.module.css';

/** What we are, in words that darken as they are read, over a globe of where mentors went. */
export function MeetGlobe({ mentors }: { mentors: readonly Mentor[] }) {
  return (
    <div className={styles.meet}>
      <Section
        ground="grid"
        size="md"
        motion="lit"
        title={[
          'Meet EduFurther: your partner on the way to grad school abroad. We connect ambitious students with people who have navigated the world of international education, giving you access to the guidance, experiences and resources that can',
          { text: 'make your journey clearer.', tone: 'action' },
        ]}
      >
        <div className={cx('cols-2', styles.row)}>
          <p className={styles.words}>
            Whether you’re just getting started or preparing to submit your application, there’s
            support for where you are and where you want to go.
          </p>
          <div className={styles.globe}>
            <RouteMap tone="globe" people={toTravellers(mentors)} origin={MAP_ORIGIN} />
          </div>
        </div>
      </Section>
    </div>
  );
}
