import type { CSSProperties } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { Chip } from '@/components/atoms/Chip/Chip';
import { ProgressTrack } from '@/components/atoms/ProgressTrack/ProgressTrack';
import { Toast } from '@/components/molecules/Toast/Toast';
import { FEED } from '@/content/mentors';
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

/* What a mentor sees, checked against the app on 31 Dec 2026. Ada and Efe are made up. */

const DEGREES = ['HND', 'Bachelor’s', 'Master’s', 'MBA', 'PhD'];

/** The second step of the application, which has four. */
export const ApplyScreen = () => (
  <Screen className={styles.apply}>
    <span className={styles.step}>Step 2 of 4</span>
    <span className={styles.bars}>
      {[1, 2, 3, 4].map((n) => (
        <ProgressTrack key={n} bar={n <= 2 ? {} : null} />
      ))}
    </span>
    <ScreenTitle>Where did you study?</ScreenTitle>
    <Field label="University">
      <Typed start={0.6} lasts={1.2}>
        University of Bristol
      </Typed>
    </Field>
    <Field label="Degree" bare>
      <span className={styles.degrees}>
        {DEGREES.map((degree) => (
          <span
            key={degree}
            className={styles.degree}
            {...(degree === 'Master’s' && chosen(cx(styles.degree, PICKED), 2.4))}
          >
            {degree}
          </span>
        ))}
      </span>
    </Field>
    <Field label="Field of study">
      <Typed start={3} lasts={1}>
        Public Health
      </Typed>
    </Field>
    <Go at={4.6}>Continue</Go>
  </Screen>
);

/** Sent, and then approved. */
export const ReviewScreen = () => (
  <Screen className={styles.review}>
    <span className={styles.turn}>
      <span className={cx('motion-loop', styles.waiting)}>
        <IconTile name="hourglass_top" size={96} iconSize={40} round className={styles.wait} />
        <ScreenTitle>Application sent, Ada</ScreenTitle>
        <span className={styles.quiet}>
          We’ll review your background and email you when there’s an update.
        </span>
      </span>
      <span className={cx('motion-loop', styles.approved)}>
        <IconTile name="check" size={96} iconSize={40} round className={styles.in} />
        <Chip tone="blue" icon="verified">
          Profile approved
        </Chip>
        <ScreenTitle>You’re in, Ada. Let’s get you booked.</ScreenTitle>
        <span className={styles.quiet}>
          Mentees can find and book you now. Check your hours any time.
        </span>
      </span>
    </span>
  </Screen>
);

/** One week of hours. They open one after another. */
const WEEK = [
  { day: 'Monday', from: '6:00 pm', to: '8:00 pm' },
  { day: 'Tuesday' },
  { day: 'Wednesday', from: '5:00 pm', to: '8:00 pm' },
  { day: 'Thursday' },
  { day: 'Friday', from: '4:00 pm', to: '6:00 pm' },
  { day: 'Saturday', from: '10:00 am', to: '1:00 pm' },
] as const;

export const HoursScreen = () => {
  let opened = 0;
  return (
    <Screen>
      <span className={styles.heading}>
        <ScreenTitle>Weekly availability</ScreenTitle>
        <Chip tone="quiet">10 hrs a week</Chip>
      </span>
      <span className={styles.week}>
        {WEEK.map((one) => {
          const isOpen = 'from' in one;
          const at = isOpen ? 0.7 + 0.8 * opened++ : 0;
          return (
            <span key={one.day} className={styles.day}>
              <span
                className={cx(isOpen && 'motion-loop', styles.switch, isOpen && styles.on)}
                style={motionDelay(at)}
              />
              <b className={styles.dayName}>{one.day}</b>
              {isOpen ? (
                <span
                  className={cx('motion-loop motion-appear', styles.times)}
                  style={motionDelay(at + 0.15)}
                >
                  <span className={styles.time}>{one.from}</span>
                  <span className={styles.to}>to</span>
                  <span className={styles.time}>{one.to}</span>
                </span>
              ) : (
                <span className={styles.quiet}>Unavailable</span>
              )}
            </span>
          );
        })}
      </span>
      <span className={styles.note}>
        <Icon name="schedule" size={16} />
        Mentees only see the times you open.
      </span>
    </Screen>
  );
};

/** A booking comes in, and then its call. */
export const FirstMenteeScreen = () => (
  <CallScreen
    who={{ initials: 'EN' }}
    label="Efe · Mentee"
    self="Ada"
    says="Thank you for making time for this!"
  >
    <Toast icon="event_available" className="motion-loop motion-rise" style={motionDelay(0.4)}>
      <b>{FEED.booked.title}:</b> {FEED.booked.who} {FEED.booked.says}
    </Toast>
  </CallScreen>
);
