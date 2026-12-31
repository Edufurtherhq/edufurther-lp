import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Logo } from '@/components/atoms/Logo/Logo';
import { DrawnSearch } from '@/components/molecules/DrawnSearch/DrawnSearch';
import { Rating } from '@/components/molecules/Rating/Rating';
import { PersonRow } from '@/components/molecules/PersonRow/PersonRow';
import { Toast } from '@/components/molecules/Toast/Toast';
import { DEMO_SEARCH, type DEMO_GUIDE, type DEMO_MENTORS } from '@/content/mentees';
import { join, studyAt, type WithProfile } from '@/lib/mentors';
import { nextWeek } from '@/lib/nextWeek';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import {
  CallScreen,
  chosen,
  Field,
  Go,
  PICKED,
  Screen,
  ScreenTitle,
  Typed,
} from '../StepDemo/parts';
import styles from './screens.module.css';

/* What a mentee sees. Amaka is made up. */

/** listed: what their live profile says. Nothing here stands in for it. */
type Person = WithProfile<(typeof DEMO_MENTORS)[number]>;
type Guide = WithProfile<typeof DEMO_GUIDE>;

export const SignUpScreen = () => (
  <Screen className={styles.signUp}>
    <Logo alt="" height={26} />
    <ScreenTitle>Create your free account</ScreenTitle>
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
    <Go at={4.6}>Email me a code</Go>
    <span className={styles.or}>or</span>
    <span className={styles.google}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a 1 KB drawing */}
      <img src="/brand/google-g.svg" alt="" width={18} height={18} loading="lazy" />
      Continue with Google
    </span>
  </Screen>
);

export const PickScreen = ({ people }: { people: readonly Person[] }) => (
  <Screen>
    <DrawnSearch className={styles.search}>
      <Typed start={0.6} lasts={0.8}>
        {DEMO_SEARCH}
      </Typed>
    </DrawnSearch>
    <b className={styles.quiet}>Mentors matching “{DEMO_SEARCH}”</b>
    {people.map(({ handle, name, initials, listed }, i) => (
      <span
        key={handle}
        {...(i === 0 ? chosen(cx(styles.match, PICKED), 3.8) : {})}
        {...(i > 0 && { className: styles.match })}
      >
        <PersonRow
          photo={listed?.photo ?? null}
          initials={initials}
          name={name}
          study={listed ? studyAt(listed) : null}
          oneLine
          className={styles.found}
        >
          {listed && listed.rating !== null && (
            <b className={styles.rating}>
              <Rating value={listed.rating} size={16} />
            </b>
          )}
        </PersonRow>
      </span>
    ))}
  </Screen>
);

const TIMES = ['9:00 AM', '11:30 AM', '4:00 PM', '7:00 PM', '8:30 PM', '9:00 PM'];
const CHOSEN_TIME = '7:00 PM';

export const BookScreen = ({ guide }: { guide: Guide }) => {
  const { days } = nextWeek();
  const chosenDay = days[1];
  return (
    <Screen>
      <span className={styles.with}>
        <Avatar src={guide.listed?.photo ?? null} initials={guide.initials} alt="" size={52} />
        <span className={styles.person}>
          <b className={styles.big}>Book a session with {guide.firstName}</b>
          <b className={styles.free}>30 min · Free</b>
        </span>
      </span>
      <b>Pick a day</b>
      <span className={styles.days}>
        {days.map((day) => {
          const [name, date] = day.split(', ');
          const look = day === chosenDay ? chosen(cx(styles.day, styles.picked), 1.7) : undefined;
          return (
            <span key={day} className={styles.day} {...look}>
              {name} <b>{date}</b>
            </span>
          );
        })}
      </span>
      <b>{chosenDay}</b>
      <span className={styles.times}>
        {TIMES.map((time) => {
          const look =
            time === CHOSEN_TIME ? chosen(cx(styles.time, styles.picked), 3.1) : undefined;
          return (
            <span key={time} className={styles.time} {...look}>
              {time}
            </span>
          );
        })}
      </span>
      <Go at={4.3} last>
        Book {chosenDay} · {CHOSEN_TIME}
      </Go>
      <Toast
        icon="check"
        className={cx('motion-loop motion-rise', styles.toast)}
        style={motionDelay(4.6)}
      >
        <b>You’re booked with {guide.firstName}</b>
      </Toast>
    </Screen>
  );
};

export const MeetScreen = ({ guide }: { guide: Guide }) => (
  <CallScreen
    who={guide}
    label={join([guide.firstName, guide.listed?.school ?? null], ' · ')}
    self="Amaka"
    says={guide.says}
  />
);
