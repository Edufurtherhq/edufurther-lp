import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Icon } from '@/components/atoms/Icon/Icon';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { LiveDot } from '@/components/atoms/LiveDot/LiveDot';
import { Looping } from '@/components/atoms/Looping/Looping';
import { ProgressTrack } from '@/components/atoms/ProgressTrack/ProgressTrack';
import { AvatarStack } from '@/components/molecules/AvatarStack/AvatarStack';
import { DEMO_PLAN, DEMO_REVIEWER } from '@/content/mentees';
import type { Mentor } from '@/lib/backend';
import { cx } from '@/lib/utils/cx';
import styles from './SessionScene.module.css';

type SessionSceneProps = { mentor: typeof DEMO_REVIEWER & { listed?: Mentor } };

const TICKS = [styles.first, styles.second, styles.third, styles.fourth];

/**
 * A drawn session: a mentor marks up a statement of purpose, and it ends as a plan. At rest it
 * shows how it ends. A picture: the words around it say the same.
 */
export function SessionScene({ mentor: { firstName, initials, listed } }: SessionSceneProps) {
  const photo = listed?.photo ?? null;
  const comment = (says: string, when: string | undefined) => (
    <div className={cx('motion-loop', styles.comment, when)}>
      <span className={styles.by}>
        <Avatar src={photo} initials={initials} alt="" size={24} />
        <b>{firstName}</b>
        now
      </span>
      {says}
    </div>
  );
  return (
    <Looping label="Session" className={cx('cols-2', styles.session)} buttonClassName={styles.stop}>
      <div aria-hidden="true" className={styles.doc}>
        <div className={styles.bar}>
          <Icon name="description" size={22} className={styles.file} />
          <b>SOP_draft_v7.docx</b>
          <span className={styles.live}>
            <LiveDot tone="green" />
            In session with {firstName}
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
          <div className={styles.comments}>
            {comment(
              'Open with your story, not a cliché. The power cuts are your why.',
              styles.early,
            )}
            {comment('Say what you found. One number beats “worked on a project”.', styles.late)}
          </div>
        </div>
        <div className={styles.over}>
          <span className={cx('motion-loop', styles.cursor)}>
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M3 2l7 19 2.5-7.5L20 11z" />
            </svg>
            {firstName}
          </span>
        </div>
      </div>
      <div aria-hidden="true" className={styles.plan}>
        <div className={styles.top}>
          <span>
            <span className={cx('eyebrow', styles.yours)}>Your plan</span>
            <b className={styles.weeks}>Next 4 weeks</b>
          </span>
          <AvatarStack
            ring="navy"
            size={42}
            people={[
              { id: 'mentor', initials, src: photo },
              { id: 'you', initials: 'You' },
            ]}
          />
        </div>
        <ProgressTrack
          tone="dark"
          className={styles.track}
          bar={{ className: cx('motion-loop', styles.done) }}
        />
        <ul>
          {DEMO_PLAN.map(({ task, by }, i) => (
            <li key={task} className={styles.task}>
              <IconTile
                name="check"
                size={24}
                iconSize={16}
                round
                className={cx('motion-loop', styles.tick, TICKS[i])}
              />
              <span className={styles.what}>{task}</span>
              <span className={styles.when}>{by}</span>
            </li>
          ))}
        </ul>
        <div className={styles.next}>
          <Icon name="event" size={22} className={styles.date} />
          <span>
            <span className={styles.when}>Follow-up session</span>
            <b className={styles.time}>Tue 20, 7:00 PM with {firstName}</b>
          </span>
        </div>
      </div>
    </Looping>
  );
}
