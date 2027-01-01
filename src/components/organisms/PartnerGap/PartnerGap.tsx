import { NOISE } from '@/content/partners';
import { Section } from '../Section/Section';
import styles from './PartnerGap.module.css';

/** Why talented students miss out, and who can change it. */
export function PartnerGap() {
  return (
    <div className={styles.section}>
      <Section
        ground="navy"
        layout="split"
        align="end"
        motion="lit"
        eyebrow="The gap"
        title="Every year, talented students miss opportunities that were built for them. Not because they aren’t good enough, but because they lack the support and guidance they need."
      >
        <div className={styles.side}>
          <ul aria-hidden="true" className={styles.noise}>
            {NOISE.map((one) => (
              <li key={one}>{one}</li>
            ))}
          </ul>
          <p className={styles.words}>
            Closing that gap is why we’re here. Mentors give the guidance, and partners help more
            students get it.
          </p>
        </div>
      </Section>
    </div>
  );
}
