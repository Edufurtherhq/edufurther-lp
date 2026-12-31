import type { CSSProperties } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { LiveDot } from '@/components/atoms/LiveDot/LiveDot';
import { Looping } from '@/components/atoms/Looping/Looping';
import { Portrait } from '@/components/atoms/Portrait/Portrait';
import { SpeechBubble } from '@/components/atoms/SpeechBubble/SpeechBubble';
import { DEMO_ADVICE, DEMO_DRAFT, DEMO_PLAN, type DEMO_REVIEWER } from '@/content/mentees';
import type { WithProfile } from '@/lib/mentors';
import { cx } from '@/lib/utils/cx';
import styles from './SessionScene.module.css';

/** Which one it is, so each can wait its turn. */
const turn = (i: number) => ({ '--i': i }) as CSSProperties;

/**
 * A drawn session: a mentee shares their screen, a mentor says what to change, and the mentee
 * leaves with notes. The app has video, screen sharing and bookings, but no shared editing and
 * no plans, so the changes are the mentee's own and so are the notes (owner, 30 Dec 2026). At
 * rest it shows how it ends. A picture: the words around it say the same.
 */
export function SessionScene({ mentor }: { mentor: WithProfile<typeof DEMO_REVIEWER> }) {
  const { firstName, initials, listed } = mentor;
  return (
    <Looping label="Session" className={cx('cols-2', styles.session)} buttonClassName={styles.stop}>
      <div aria-hidden="true" className={styles.shared}>
        <div className={styles.bar}>
          <Icon name="description" size={22} className={styles.file} />
          <b>{DEMO_DRAFT}</b>
          <span className={styles.live}>
            <LiveDot tone="green" />
            Sharing your screen with {firstName}
          </span>
        </div>
        <div className={styles.sheet}>
          <div className={styles.text}>
            <span className={cx('eyebrow', styles.kind)}>
              Statement of purpose · MSc Renewable Energy
            </span>
            <p>
              <span className={cx('motion-loop', styles.cut)}>
                I have always been passionate about physics since I was a child.
              </span>{' '}
              <span className={cx('motion-loop', styles.added)}>
                Three power cuts a week taught me why energy research matters.
              </span>{' '}
              Growing up in Ibadan, I studied by lamplight and wondered why a city of millions could
              not keep its lights on.
            </p>
            <p>
              During my final year at the University of Ibadan, I{' '}
              <span className={cx('motion-loop', styles.marked)}>worked on a project</span> that
              measured solar output on campus rooftops across two seasons.
            </p>
            <div className={styles.lines}>
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className={cx('motion-loop', styles.advice)}>
            <span className={styles.video}>
              <Portrait
                src={listed?.photo ?? null}
                initials={initials}
                focus={listed?.focus}
                sizes="(max-width: 640px) 100vw, 260px"
                className={styles.them}
              />
              <span className={styles.name}>{firstName}</span>
            </span>
            {DEMO_ADVICE.map((says, i) => (
              <SpeechBubble key={says} className={styles.says} style={turn(i)}>
                {says}
              </SpeechBubble>
            ))}
          </div>
        </div>
        <div className={styles.over}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            className={cx('motion-loop', styles.pointer)}
          >
            <path d="M3 2l7 19 2.5-7.5L20 11z" />
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className={styles.notes}>
        <span>
          <span className={cx('eyebrow', styles.mine)}>My notes</span>
          <b className={styles.weeks}>Next 4 weeks</b>
        </span>
        <ul className={cx('motion-loop', styles.tasks)}>
          {DEMO_PLAN.map(({ task, by }, i) => (
            <li key={task} className={styles.task} style={turn(i)}>
              <IconTile name="check" size={24} iconSize={16} className={styles.tick} />
              <span className={styles.what}>{task}</span>
              <span className={styles.when}>{by}</span>
            </li>
          ))}
        </ul>
        <div className={styles.next}>
          <Icon name="event" size={22} className={styles.date} />
          <span>
            <span className={styles.when}>Next session</span>
            <b className={styles.time}>Tue, Jan 19 with {firstName}</b>
          </span>
        </div>
      </div>
    </Looping>
  );
}
