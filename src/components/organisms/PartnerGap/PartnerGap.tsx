import { NOISE } from '@/content/partners';
import { Section } from '../Section/Section';
import styles from './PartnerGap.module.css';

/** Why a good opportunity does not reach the right student by itself. */
export function PartnerGap() {
  return (
    <div className={styles.section}>
      <Section
        ground="navy"
        layout="split"
        align="end"
        motion="lit"
        eyebrow="The gap"
        title="Every year, talented students miss opportunities that were built for them. Not because they weren’t good enough, but because nobody told them in time."
      >
        <div className={styles.side}>
          <ul aria-hidden="true" className={styles.noise}>
            {NOISE.map((one) => (
              <li key={one}>{one}</li>
            ))}
          </ul>
          <p className={styles.words}>
            Your program could be exactly what a student needs. EduFurther puts it in front of them
            while they’re still choosing, alongside a mentor who can help them apply well.
          </p>
        </div>
      </Section>
    </div>
  );
}
