import type { CSSProperties, ReactNode } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Icon } from '@/components/atoms/Icon/Icon';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { Logo } from '@/components/atoms/Logo/Logo';
import { Portrait } from '@/components/atoms/Portrait/Portrait';
import { Rating } from '@/components/molecules/Rating/Rating';
import type { DEMO_GUIDE, DEMO_MENTORS } from '@/content/mentees';
import type { Mentor } from '@/lib/backend';
import { join, studyOf } from '@/lib/mentors';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './screens.module.css';

/* The app, drawn. Each screen has six seconds, and rests on its last moment for anyone who
   asked for less motion. Amaka is made up. */

/** listed: what their live profile says. Nothing here stands in for it. */
type Person = (typeof DEMO_MENTORS)[number] & { listed?: Mentor };
type Guide = typeof DEMO_GUIDE & Person;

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
    <span>
      <b className={styles.title}>Create your free account</b>
      <span className={styles.quiet}>Your first mentorship session is free.</span>
    </span>
    <span className={styles.google}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a 1 KB drawing */}
      <img src="/brand/google-g.svg" alt="" width={18} height={18} loading="lazy" />
      Continue with Google
    </span>
    <span className={styles.or}>or</span>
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
    <span {...chosen(cx(styles.go, styles.pressed), 4.6)}>Sign up for free</span>
  </div>
);

export const PickScreen = ({ people }: { people: readonly Person[] }) => (
  <div className={styles.screen}>
    <span className={styles.search}>
      <Icon name="search" size={20} className={styles.glass} />
      <Typed start={0.3} lasts={1.6}>
        SOP review for a PhD in the US
      </Typed>
    </span>
    <b className={styles.quiet}>{people.length} mentors match</b>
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

const DAYS = ['Mon 12', 'Tue 13', 'Wed 14', 'Thu 15'];
const TIMES = ['9:00 AM', '11:30 AM', '4:00 PM', '7:00 PM', '8:30 PM', '9:00 PM'];
const CHOSEN = { day: 'Tue 13', time: '7:00 PM' };

export const BookScreen = ({ guide }: { guide: Guide }) => (
  <div className={styles.screen}>
    <span className={styles.with}>
      <Avatar src={guide.listed?.photo ?? null} initials={guide.initials} alt="" size={52} />
      <span className={styles.person}>
        <b className={styles.big}>Book with {guide.firstName}</b>
        <b className={styles.free}>Free first session · 30 min</b>
      </span>
    </span>
    <b className={cx('eyebrow', styles.quiet)}>Pick a day</b>
    <span className={styles.days}>
      {DAYS.map((day) => {
        const [name, date] = day.split(' ');
        const look = day === CHOSEN.day ? chosen(cx(styles.day, styles.picked), 1.7) : undefined;
        return (
          <span key={day} className={styles.day} {...look}>
            {name} <b className={styles.big}>{date}</b>
          </span>
        );
      })}
    </span>
    <b className={cx('eyebrow', styles.quiet)}>Pick a time · Lagos (WAT)</b>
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
      Book for {CHOSEN.time}, {CHOSEN.day}
    </span>
    <span className={cx('motion-loop motion-rise', styles.toast)} style={motionDelay(4.6)}>
      <IconTile name="check" size={28} iconSize={18} round className={styles.tick} />
      Session booked. Reminder set.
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
      <span className={cx('motion-loop motion-rise', styles.says)} style={motionDelay(2.4)}>
        {guide.says}
      </span>
    </span>
    <span className={styles.controls}>
      {(['mic', 'videocam', 'chat', 'call_end'] as const).map((name) => (
        <Icon key={name} name={name} size={22} className={styles.control} />
      ))}
    </span>
  </div>
);
