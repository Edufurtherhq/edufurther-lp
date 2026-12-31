import { Button } from '@/components/atoms/Button/Button';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Looping } from '@/components/atoms/Looping/Looping';
import { ButtonNote } from '@/components/molecules/ButtonNote/ButtonNote';
import { FREE_TO_JOIN, LOOKING_FOR } from '@/content/mentors';
import { cta } from '@/lib/analytics/ctaClicks';
import { signup } from '@/lib/links';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import { EndCard } from '../EndCard/EndCard';
import styles from './EndCtaRings.module.css';

const RINGS = [0, 1.5, 3, 4.5];

/** The Mentors page's last word: someone is looking right now, and rings go out from them. */
export function EndCtaRings() {
  return (
    <Looping label="Rings and searches" className={styles.loop} buttonClassName={styles.pause}>
      <EndCard
        title={['Someone is applying to your program', { text: 'right now.', tone: 'mint' }]}
        lead="Be the reply they’re hoping for. Share an hour, answer the questions you once had, and help them take their next step."
        leadWidth={560}
        backdrop={
          <div aria-hidden="true" className={styles.rings}>
            {RINGS.map((into) => (
              <i key={into} className="motion-loop" style={motionDelay(-into)} />
            ))}
          </div>
        }
        above={
          <p aria-hidden="true" className={styles.search}>
            <Icon name="search" size={18} className={styles.glass} />
            <span className={styles.window}>
              <span className={cx('motion-loop motion-step', styles.list)}>
                {[...LOOKING_FOR, LOOKING_FOR[0]].map((what, i) => (
                  <span key={i}>{what}</span>
                ))}
              </span>
            </span>
          </p>
        }
      >
        <ButtonNote note={FREE_TO_JOIN} align="center" tone="dark">
          <Button
            variant="primary-on-dark"
            href={signup('mentor')}
            {...cta('end_apply', 'signup_mentor')}
          >
            Apply to become a mentor
          </Button>
        </ButtonNote>
      </EndCard>
    </Looping>
  );
}
