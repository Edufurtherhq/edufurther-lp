import type { CSSProperties, ReactNode } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Icon } from '@/components/atoms/Icon/Icon';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { Logo } from '@/components/atoms/Logo/Logo';
import { Portrait } from '@/components/atoms/Portrait/Portrait';
import { SpeechBubble } from '@/components/atoms/SpeechBubble/SpeechBubble';
import { DrawnSearch } from '@/components/molecules/DrawnSearch/DrawnSearch';
import { Rating } from '@/components/molecules/Rating/Rating';
import { DEMO_SEARCH, type DEMO_GUIDE, type DEMO_MENTORS } from '@/content/mentees';
import { join, studyOf, type WithProfile } from '@/lib/mentors';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './screens.module.css';

/* The app, drawn: its own layout and words, so nobody is promised a screen they will not
   find (owner, 30 Dec 2026). Each screen has six seconds, and rests on its last moment for anyone who
   asked for less motion. Amaka is made up. */

/** listed: what their live profile says. Nothing here stands in for it. */
type Person = WithProfile<(typeof DEMO_MENTORS)[number]>;
type Guide = WithProfile<typeof DEMO_GUIDE>;

/** Typed out from `start`, taking `lasts` seconds. */
function Typed({ start, lasts, children }: { start: number; lasts: number; children: string }) {
  return (
    <span
      className={cx('motion-loop motion-typed', styles.typed)}
      style={{ ...motionDelay(start), '--motion-speed': `${lasts}s` } as CSSProperties}
    >
      {children}
    </span>
  );
}

/** Changes to how it rests at `at` seconds. */
const chosen = (look: string | undefined, at: number) => ({
  className: cx('motion-loop', look),
  style: motionDelay(at),
});

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <span className={styles.field}>
    <b>{label}</b>
    <span className={styles.box}>{children}</span>
  </span>
);

export const SignUpScreen = () => (
  <div className={cx(styles.screen, styles.signUp)}>
    <Logo alt="" height={26} />
    <b className={styles.title}>Create your free account</b>
    <Field label="Full name">
      <Typed start={0.7} lasts={1.2}>
        Amaka Okafor
      </Typed>
    </Field>
    <Field label="Email">
      <Typed start={2.2} lasts={1.6}>
        amaka.okafor@gmail.com
      </Typed>
    </Field>
    <span {...chosen(cx(styles.go, styles.pressed), 4.6)}>Email me a code</span>
    <span className={styles.or}>or</span>
    <span className={styles.google}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a 1 KB drawing */}
      <img src="/brand/google-g.svg" alt="" width={18} height={18} loading="lazy" />
      Continue with Google
    </span>
  </div>
);

export const PickScreen = ({ people }: { people: readonly Person[] }) => (
  <div className={styles.screen}>
    <DrawnSearch className={styles.search}>
      <Typed start={0.6} lasts={0.8}>
        {DEMO_SEARCH}
      </Typed>
    </DrawnSearch>
    <b className={styles.quiet}>Mentors matching “{DEMO_SEARCH}”</b>
    {people.map(({ handle, name, initials, listed }, i) => (
      <span
        key={handle}
        {...(i === 0 ? chosen(cx(styles.match, styles.hit), 3.8) : {})}
        {...(i > 0 && { className: styles.match })}
      >
        <Avatar src={listed?.photo ?? null} initials={initials} alt="" />
        <span className={styles.person}>
          <b>{name}</b>
          {listed && (
            <span className={styles.studies}>{join([studyOf(listed), listed.school], ' · ')}</span>
          )}
        </span>
        {listed && listed.rating !== null && (
          <b className={styles.rating}>
            <Rating value={listed.rating} size={16} />
          </b>
        )}
      </span>
    ))}
  </div>
);

const DAYS = ['Mon, Jan 11', 'Tue, Jan 12', 'Wed, Jan 13', 'Thu, Jan 14', 'Fri, Jan 15'];
const TIMES = ['9:00 AM', '11:30 AM', '4:00 PM', '7:00 PM', '8:30 PM', '9:00 PM'];
const CHOSEN = { day: 'Tue, Jan 12', time: '7:00 PM' };

export const BookScreen = ({ guide }: { guide: Guide }) => (
  <div className={styles.screen}>
    <span className={styles.with}>
      <Avatar src={guide.listed?.photo ?? null} initials={guide.initials} alt="" size={52} />
      <span className={styles.person}>
        <b className={styles.big}>Book a session with {guide.firstName}</b>
        <b className={styles.free}>30 min · Free</b>
      </span>
    </span>
    <b>Pick a day</b>
    <span className={styles.days}>
      {DAYS.map((day) => {
        const [name, date] = day.split(', ');
        const look = day === CHOSEN.day ? chosen(cx(styles.day, styles.picked), 1.7) : undefined;
        return (
          <span key={day} className={styles.day} {...look}>
            {name} <b>{date}</b>
          </span>
        );
      })}
    </span>
    <b>{CHOSEN.day}</b>
    <span className={styles.times}>
      {TIMES.map((time) => {
        const look = time === CHOSEN.time ? chosen(cx(styles.time, styles.picked), 3.1) : undefined;
        return (
          <span key={time} className={styles.time} {...look}>
            {time}
          </span>
        );
      })}
    </span>
    <span {...chosen(cx(styles.go, styles.last, styles.pressed), 4.3)}>
      Book {CHOSEN.day} · {CHOSEN.time}
    </span>
    <span className={cx('motion-loop motion-rise', styles.toast)} style={motionDelay(4.6)}>
      <IconTile name="check" size={28} iconSize={18} round className={styles.tick} />
      You’re booked with {guide.firstName}
    </span>
  </div>
);

export const MeetScreen = ({ guide }: { guide: Guide }) => (
  <div className={cx(styles.screen, styles.call)}>
    <span className={styles.video}>
      <Portrait
        src={guide.listed?.photo ?? null}
        initials={guide.initials}
        focus={guide.listed?.focus}
        sizes="(max-width: 1000px) 100vw, 640px"
        className={styles.them}
      />
      <span className={styles.caption}>
        {join([guide.firstName, guide.listed?.school ?? null], ' · ')}
      </span>
      <b className={styles.you}>Amaka</b>
      <SpeechBubble className={cx('motion-loop motion-rise', styles.says)} style={motionDelay(2.4)}>
        {guide.says}
      </SpeechBubble>
    </span>
    <span className={styles.controls}>
      {(['mic', 'videocam', 'chat', 'call_end'] as const).map((name) => (
        <Icon key={name} name={name} size={22} className={styles.control} />
      ))}
    </span>
  </div>
);
