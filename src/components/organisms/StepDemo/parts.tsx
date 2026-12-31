import type { CSSProperties, ReactNode } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { SpeechBubble } from '@/components/atoms/SpeechBubble/SpeechBubble';
import { VideoTile } from '@/components/molecules/VideoTile/VideoTile';
import type { WithProfile } from '@/lib/mentors';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './parts.module.css';

/* The app, drawn, for DemoScreens: its own layout and words, so nobody is promised
   a screen they will not find (owner, 30 Dec 2026). Each screen has six seconds
   to play, and rests on its last moment for anyone who asked for less motion. */

type PartProps = { className?: string; children: ReactNode };

/** `className` can set the --screen- properties: see parts.module.css. */
export const Screen = ({ className, children }: PartProps) => (
  <div className={cx(styles.screen, className)}>{children}</div>
);

export const ScreenTitle = ({ children }: { children: ReactNode }) => (
  <b className={styles.title}>{children}</b>
);

/** Typed out from `start`, taking `lasts` seconds. */
export function Typed({
  start,
  lasts,
  children,
}: {
  start: number;
  lasts: number;
  children: string;
}) {
  return (
    <span
      className={cx('motion-loop motion-typed', styles.typed)}
      style={{ ...motionDelay(start), '--motion-speed': `${lasts}s` } as CSSProperties}
    >
      {children}
    </span>
  );
}

/** Changes from plain white to how it rests, at `at` seconds. */
export const chosen = (look: string | undefined, at: number) => ({
  className: cx('motion-loop', styles.chosen, look),
  style: motionDelay(at),
});

/** The app's blue for something chosen, to rest on. */
export const PICKED = styles.picked;

/** bare: for something other than a box to type in. */
export const Field = ({
  label,
  bare,
  children,
}: {
  label: string;
  bare?: boolean;
  children: ReactNode;
}) => (
  <span className={styles.field}>
    <b>{label}</b>
    {bare ? children : <span className={styles.box}>{children}</span>}
  </span>
);

/** The screen's button, pressed at `at` seconds. last: at the foot of the screen. */
export const Go = ({ at, last, children }: { at: number; last?: boolean; children: ReactNode }) => (
  <span
    className={cx('motion-loop', styles.go, styles.pressed, last && styles.last)}
    style={motionDelay(at)}
  >
    {children}
  </span>
);

/** The app's switch. opensAt: goes on then, in seconds. */
export const Switch = ({ on, opensAt }: { on: boolean; opensAt?: number }) => (
  <span
    className={cx(
      styles.switch,
      on && styles.on,
      opensAt !== undefined && cx('motion-loop', styles.opening),
    )}
    style={opensAt === undefined ? undefined : motionDelay(opensAt)}
  />
);

export type HoursDayProps = {
  day: string;
  /** Without them the day is closed. */
  hours?: { from: string; to: string };
  opensAt?: number;
};

/** A day of a mentor's weekly hours. Whoever holds it can set --day-h, its height, --day-gap, and --day-name, the width of the name. */
export const HoursDay = ({ day, hours, opensAt }: HoursDayProps) => (
  <span className={styles.day}>
    <Switch on={Boolean(hours)} opensAt={opensAt} />
    <b className={styles.dayName}>{day}</b>
    {hours ? (
      <span
        className={cx(styles.times, opensAt !== undefined && 'motion-loop motion-appear')}
        style={opensAt === undefined ? undefined : motionDelay(opensAt + 0.15)}
      >
        <span className={styles.time}>{hours.from}</span>
        <span className={styles.to}>to</span>
        <span className={styles.time}>{hours.to}</span>
      </span>
    ) : (
      <span className={styles.closed}>Unavailable</span>
    )}
  </span>
);

type CallScreenProps = {
  /** Across from you. */
  who: WithProfile<{ initials: string }>;
  label: string;
  /** On your own camera. */
  self: string;
  /** What they say, once the call is on. */
  says?: string;
  /** Over the call. */
  children?: ReactNode;
};

/** A session on EduFurther video. */
export const CallScreen = ({ who, label, self, says, children }: CallScreenProps) => (
  <Screen className={styles.call}>
    {children}
    <VideoTile
      who={who}
      label={label}
      speaks
      sizes="(max-width: 1000px) 100vw, 640px"
      className={styles.video}
    >
      <b className={styles.self}>{self}</b>
      {says && (
        <SpeechBubble
          className={cx('motion-loop motion-rise', styles.says)}
          style={motionDelay(2.4)}
        >
          {says}
        </SpeechBubble>
      )}
    </VideoTile>
    <span className={styles.controls}>
      {(['mic', 'videocam', 'chat', 'call_end'] as const).map((name) => (
        <Icon key={name} name={name} size={22} className={styles.control} />
      ))}
    </span>
  </Screen>
);
