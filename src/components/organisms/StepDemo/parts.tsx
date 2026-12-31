import type { CSSProperties, ReactNode } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import type { IconName } from '@/components/atoms/Icon/iconNames';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { SpeechBubble } from '@/components/atoms/SpeechBubble/SpeechBubble';
import { VideoTile } from '@/components/molecules/VideoTile/VideoTile';
import type { WithProfile } from '@/lib/mentors';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './parts.module.css';

/* The app, drawn, for the steps of a StepDemo: its own layout and words, so nobody is promised
   a screen they will not find (owner, 30 Dec 2026). Each screen has six seconds, and rests on
   its last moment for anyone who asked for less motion. */

type PartProps = { className?: string; children: ReactNode };

/** `className` can set --screen-gap, --screen-at, --screen-ground and --screen-ink. */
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

export const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <span className={styles.field}>
    <b>{label}</b>
    <span className={styles.box}>{children}</span>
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

/** What the app says for a moment. `className` places it. */
export const Toast = ({
  at,
  icon = 'check',
  className,
  children,
}: PartProps & { at: number; icon?: IconName }) => (
  <span className={cx('motion-loop motion-rise', styles.toast, className)} style={motionDelay(at)}>
    <IconTile name={icon} size={28} iconSize={18} round className={styles.done} />
    <span>{children}</span>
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
