import { Button } from '@/components/atoms/Button/Button';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { ClosingLine } from '@/components/molecules/ClosingLine/ClosingLine';
import { Marquee } from '@/components/molecules/Marquee/Marquee';
import { BRINGS, DEMO_REVIEWER } from '@/content/mentees';
import { cta } from '@/lib/analytics/ctaClicks';
import type { Mentor } from '@/lib/backend';
import { explore } from '@/lib/links';
import { withProfile } from '@/lib/mentors';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import { Section } from '../Section/Section';
import styles from './BringAnything.module.css';
import { SessionScene } from './SessionScene';

/** What mentees bring to a call, and one being worked through until it is a plan. */
export function BringAnything({ mentors }: { mentors: readonly Mentor[] }) {
  return (
    <Section
      ground="subtle"
      size="md"
      titleWidth={12}
      title={['Bring anything.', { text: 'Leave with a plan.', tone: 'action' }]}
      leadAt="beside"
      lead="A messy draft, a half-finished shortlist, a question you’re shy to ask. Your mentor works through it with you, live."
    >
      <div className={styles.all}>
        <div>
          <p className={cx('eyebrow', styles.label)}>What mentees bring</p>
          <Marquee label="What mentees bring" speed={50}>
            {BRINGS.map(({ icon, kind, name, help }, i) => (
              <div
                key={name}
                className={cx('motion-loop motion-float', styles.thing)}
                style={motionDelay(i * -0.7)}
              >
                <IconTile
                  name={icon}
                  size={40}
                  iconSize={22}
                  className={cx(styles.icon, styles[kind])}
                />
                <p>
                  <b className={styles.name}>{name}</b>
                  <span className={styles.help}>{help}</span>
                </p>
              </div>
            ))}
          </Marquee>
        </div>
        <SessionScene mentor={withProfile(mentors)(DEMO_REVIEWER)} />
        <div className={styles.close}>
          <ClosingLine size="sm">
            Whatever your question, you don’t have to figure out the answer by yourself.
          </ClosingLine>
          <div className="button-row">
            <Button href={explore()} {...cta('bring_book_session', 'explore')}>
              Book a free session
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
