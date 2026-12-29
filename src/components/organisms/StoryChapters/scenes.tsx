import type { CSSProperties, ReactNode } from 'react';
import { AnimatedText } from '@/components/atoms/AnimatedText/AnimatedText';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Chip } from '@/components/atoms/Chip/Chip';
import { Icon } from '@/components/atoms/Icon/Icon';
import { Rating } from '@/components/molecules/Rating/Rating';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './scenes.module.css';

/* Drawn scenes for the story. Each plays once, inside five seconds, and rests on its
   last frame, which is also all that anyone who asked for less motion sees. */

function Scene({ ground, children }: { ground: 'white' | 'night' | 'blue'; children: ReactNode }) {
  return <div className={cx('motion-rise', styles.scene, styles[ground])}>{children}</div>;
}
/** Where something sits and how far it leans, over its own start time. */
const place = (delay: number, at: Partial<Record<string, string>>) =>
  ({ ...motionDelay(delay), ...at }) as CSSProperties;

const NOTES = [
  { school: 'Bristol', look: styles.lemon, at: { left: '8%', top: '12%', '--lean': '-6deg' } },
  { school: 'Toronto', look: styles.mint, at: { right: '8%', top: '7%', '--lean': '5deg' } },
  { school: 'Erciyes', look: styles.sky, at: { left: '12%', bottom: '11%', '--lean': '-3deg' } },
  { school: 'Malaya', look: styles.rose, at: { right: '9%', bottom: '14%', '--lean': '7deg' } },
];

export function QuestionScene() {
  return (
    <Scene ground="white">
      {NOTES.map(({ school, look, at }, i) => (
        <span
          key={school}
          className={cx('motion-rise', styles.note, look)}
          style={place(0.4 + i * 0.2, at)}
        >
          <Icon name="school" size={16} />
          {school}
        </span>
      ))}
      <div className={styles.search}>
        <span className={styles.who}>
          <Avatar initials="AO" alt="" size={34} />
          Amaka, 22 · Lagos
        </span>
        <span className={styles.query}>
          <Icon name="search" size={24} />
          <span>
            <AnimatedText by="char" text="how do I study abroad for free?" delay={1.4} />
          </span>
        </span>
        <span className={styles.time}>11:48 PM · 4th search tonight</span>
      </div>
    </Scene>
  );
}

const TABS = [
  'Top 50 fully funded scholarships',
  'Do I need IELTS? (2027)',
  'Reddit: MSc with a 2:1?',
  'Agent fees explained',
  'Visa interview horror stories',
  'Best countries for Nigerians',
];
const LEANS = [-18, -10, -4, 4, 10, 18];
const ADVICE = [
  { said: '“Apply early!”', at: { left: '6%', top: '16%' } },
  { said: '“Wait for funding first”', at: { right: '6%', top: '22%' } },
  { said: '“You need an agent”', at: { left: '7%', bottom: '10%' } },
  { said: '“Don’t use an agent”', at: { right: '6%', bottom: '16%' } },
];

export function NoiseScene() {
  return (
    <Scene ground="night">
      <div className={styles.tabs}>
        {TABS.map((tab, i) => (
          <span
            key={tab}
            className={styles.tab}
            style={place(0.4 + i * 0.25, {
              '--lean': `${LEANS[i]}deg`,
              '--lift': `${40 - i * 16}px`,
            })}
          >
            <i className={styles.favicon} />
            <span className={styles.tabName}>{tab}</span>
          </span>
        ))}
      </div>
      {ADVICE.map(({ said, at }, i) => (
        <span
          key={said}
          className={cx('motion-rise', styles.advice)}
          style={place(1.8 + i * 0.4, at)}
        >
          {said}
        </span>
      ))}
      <span className={styles.open}>
        <Chip tone="alert" icon="tab">
          47 tabs open
        </Chip>
      </span>
    </Scene>
  );
}

export function CallScene() {
  return (
    <Scene ground="night">
      <div className={styles.call}>
        <span className={styles.speaking}>
          <Avatar initials="TF" alt="" size={104} tone="blue" />
        </span>
        <span className={styles.self}>
          <Avatar initials="AO" alt="" size={44} />
        </span>
        <span className={styles.onCall}>
          <Chip tone="alert">Free intro call</Chip>
        </span>
        <span className={styles.caption}>
          <b className={styles.speaker}>Tobi · MSc, University of Bristol</b>
          <span>
            <AnimatedText
              by="char"
              text="I applied to the same programme two years ago. Here’s what actually worked."
              delay={1}
              step={0.035}
            />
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
    <Scene ground="white">
      <div className={styles.plan}>
        <span className={styles.planTop}>
          <b className={styles.planName}>Amaka’s plan</b>
          <span className={styles.after}>After 1 session</span>
        </span>
        {PLAN.map((step, i) => (
          <span key={step} className={styles.step} style={motionDelay(0.8 + i * 0.7)}>
            <span className={styles.box}>
              <Icon name="check" size={16} />
            </span>
            {step}
          </span>
        ))}
        <span className={styles.progress}>
          <span className={cx('motion-fill', styles.done)} />
        </span>
      </div>
    </Scene>
  );
}

export function CircleScene() {
  return (
    <Scene ground="blue">
      <div className={styles.flip}>
        <div className={styles.sides}>
          <div className={styles.face}>
            <Avatar initials="AO" alt="" size={72} />
            <b className={styles.name}>Amaka</b>
            <Chip tone="blue">Mentee · Lagos</Chip>
            <span>Looking for: MSc, funded</span>
          </div>
          <div className={cx(styles.face, styles.back)}>
            <Avatar initials="AO" alt="" size={72} />
            <b className={styles.name}>Amaka</b>
            <Chip tone="dark">Mentor · MSc, University of Bristol</Chip>
            <span className={styles.rating}>
              <Rating value={5} /> · 12 sessions held
            </span>
          </div>
        </div>
      </div>
      <span className={cx('motion-rise', styles.toast)} style={motionDelay(3.2)}>
        <Icon name="event_available" size={18} className={styles.toastIcon} />
        <span>
          <b>New request</b> from a student in Accra
        </span>
      </span>
    </Scene>
  );
}
