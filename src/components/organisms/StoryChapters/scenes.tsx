import type { CSSProperties, ReactNode } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Chip } from '@/components/atoms/Chip/Chip';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Looping } from '@/components/atoms/Looping/Looping';
import { ProgressTrack } from '@/components/atoms/ProgressTrack/ProgressTrack';
import { Star } from '@/components/atoms/Star/Star';
import { DrawnSearch } from '@/components/molecules/DrawnSearch/DrawnSearch';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './scenes.module.css';

/* Drawn scenes for the story. Each keeps moving, with a button that stops it, and shows
   its whole picture to anyone who asked for less motion. Amaka and Tobi are made up, and
   the words beside each scene tell the story without them. */

type SceneProps = {
  label: string;
  ground: 'white' | 'night' | 'lit' | 'blue';
  children: ReactNode;
};

function Scene({ label, ground, children }: SceneProps) {
  return (
    <Looping
      label={label}
      className={cx(styles.scene, styles[ground])}
      buttonClassName={styles.stop}
    >
      <div aria-hidden="true" className={styles.picture}>
        {children}
      </div>
    </Looping>
  );
}
/** Where something sits, how it leans, and how far into its loop it starts. */
const place = (start: number, at: Partial<Record<string, string>> = {}) =>
  ({ ...motionDelay(start), ...at }) as CSSProperties;

/** An `inset`, and another for phones, where the drawn one would cover its neighbours. */
const spot = (at: string, onPhones: string) => ({ '--at': at, '--at-phone': onPhones });

const NOTES = [
  {
    school: 'Bristol',
    look: styles.lemon,
    at: { ...spot('12% auto auto 8%', '6% auto auto 5%'), '--lean': '-6deg' },
  },
  {
    school: 'Toronto',
    look: styles.mint,
    at: { ...spot('6% auto auto 66%', '4% 5% auto auto'), '--lean': '5deg' },
  },
  {
    school: 'Erciyes',
    look: styles.sky,
    at: { ...spot('70% auto auto 14%', 'auto auto 15% 6%'), '--lean': '-3deg' },
  },
  {
    school: 'Malaya',
    look: styles.rose,
    at: { ...spot('68% auto auto 70%', 'auto 6% 17% auto'), '--lean': '7deg' },
  },
];

export function QuestionScene() {
  return (
    <Scene label="Late-night search" ground="white">
      {NOTES.map(({ school, look, at }, i) => (
        <span
          key={school}
          className={cx('motion-loop motion-float', styles.note, look)}
          style={place(i * -1.4, at)}
        >
          <Icon name="school" size={16} />
          {school}
        </span>
      ))}
      <div className={styles.search}>
        <span className={styles.who}>
          <Avatar initials="AO" alt="" size={30} />
          Amaka, 22 · Lagos
        </span>
        <DrawnSearch quiet className={styles.query}>
          <span className={cx('motion-loop', styles.typed)}>how do I study abroad for free?</span>
        </DrawnSearch>
        <span className={styles.time}>11:48 PM · 4th search tonight</span>
      </div>
    </Scene>
  );
}

const TABS = [
  { title: 'Top 50 fully funded scholarships', lean: -18 },
  { title: 'Do I need IELTS? (2027)', lean: -10 },
  { title: 'Reddit: MSc with a 2:1?', lean: -4 },
  { title: 'Agent fees explained', lean: 4 },
  { title: 'Visa interview horror stories', lean: 10 },
  { title: 'Best countries for Nigerians', lean: 18 },
];
const ADVICE = [
  { said: '“Apply early!”', start: 0, at: spot('14% auto auto 8%', '17% auto auto 4%') },
  {
    said: '“Wait for funding first”',
    start: -1.5,
    at: spot('22% 8% auto auto', '17% 4% auto auto'),
  },
  {
    said: '“You need an agent”',
    start: -3,
    at: spot('auto auto 14% 12%', 'auto auto 9% 5%'),
  },
  {
    said: '“Don’t use an agent”',
    start: -2.2,
    at: spot('auto 10% 18% auto', 'auto 5% 22% auto'),
  },
];

export function NoiseScene() {
  return (
    <Scene label="Open tabs" ground="night">
      <div className={styles.tabs}>
        {TABS.map(({ title, lean }, i) => (
          <span
            key={title}
            className={cx('motion-loop', styles.tab)}
            style={place(i * -0.4, { '--lean': `${lean}deg`, '--i': `${i}` })}
          >
            <i className={styles.favicon} />
            <b className={styles.tabName}>{title}</b>
          </span>
        ))}
      </div>
      {ADVICE.map(({ said, start, at }) => (
        <span key={said} className={cx('motion-loop', styles.advice)} style={place(start, at)}>
          {said}
        </span>
      ))}
      <span className={styles.open}>
        <Chip tone="alarm" icon="tab">
          47 tabs open
        </Chip>
      </span>
    </Scene>
  );
}

export function CallScene() {
  return (
    <Scene label="Intro call" ground="lit">
      <div className={styles.call}>
        <span className={cx('motion-loop', styles.speaking)}>
          <Avatar initials="TF" alt="" size={104} tone="blue" />
        </span>
        <span className={styles.self}>
          <Avatar initials="AO" alt="" size={42} />
        </span>
        <span className={styles.onCall}>
          <Chip tone="alert" dot>
            Free intro call
          </Chip>
        </span>
        <span className={styles.caption}>
          <b className={styles.speaker}>Tobi · MSc, University of Bristol</b>
          <span className={cx('motion-loop', styles.said)}>
            I applied to the same programme two years ago. Here’s what actually worked.
          </span>
        </span>
      </div>
    </Scene>
  );
}

const PLAN = [
  'Shortlist of 4 funded programmes',
  'SOP draft, with feedback',
  '3 scholarships, with deadlines',
  'Next session booked',
];

export function PlanScene() {
  return (
    <Scene label="Amaka’s plan" ground="white">
      <div className={styles.plan}>
        <span className={styles.planTop}>
          <b className={styles.planName}>Amaka’s plan</b>
          <span className={styles.after}>After 1 session</span>
        </span>
        <div className={styles.steps}>
          {PLAN.map((step, i) => (
            <span key={step} className={cx('motion-loop', styles.step)} style={place(i * 0.7)}>
              <span className={cx('motion-loop', styles.box)}>
                <Icon name="check" size={16} className={cx('motion-loop', styles.tick)} />
              </span>
              {step}
            </span>
          ))}
        </div>
        <ProgressTrack
          tone="dark"
          className={styles.progress}
          bar={{ className: cx('motion-loop', styles.done) }}
        />
      </div>
    </Scene>
  );
}

export function CircleScene() {
  return (
    <Scene label="Mentee to mentor" ground="blue">
      <div className={styles.flip}>
        <div className={cx('motion-loop', styles.sides)}>
          <div className={styles.face}>
            <Avatar initials="AO" alt="" size={72} />
            <b className={styles.name}>Amaka</b>
            <Chip tone="blue">Mentee · Lagos</Chip>
            <span className={styles.wants}>Looking for: MSc, funded</span>
          </div>
          <div className={cx(styles.face, styles.back)}>
            <Avatar initials="AO" alt="" size={72} />
            <b className={styles.name}>Amaka</b>
            <Chip tone="mint-on-navy">Mentor · MSc, University of Bristol</Chip>
            <span className={styles.rating}>
              <Star size={16} />
              5.0 · 12 sessions held
            </span>
          </div>
        </div>
      </div>
      <span className={cx('motion-loop', styles.toast)}>
        <Icon name="event_available" size={18} className={styles.toastIcon} />
        <span>
          <b>New request</b> from a student in Accra
        </span>
      </span>
    </Scene>
  );
}
