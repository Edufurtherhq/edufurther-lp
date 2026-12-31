'use client';

import { useEffect, useRef, type AnimationEvent, type CSSProperties } from 'react';
import { AnimatedText } from '@/components/atoms/AnimatedText/AnimatedText';
import { Button } from '@/components/atoms/Button/Button';
import { Logo } from '@/components/atoms/Logo/Logo';
import { ProgressTrack } from '@/components/atoms/ProgressTrack/ProgressTrack';
import { motionDelay } from '@/lib/motion/delay';
import { remembered } from '@/lib/remembered';
import { useHydrated } from '@/lib/useHydrated';
import { cx } from '@/lib/utils/cx';
import styles from './MenteeIntro.module.css';
import { CAPS, CONFETTI } from './pieces';
import { startIntro } from './startIntro';

const KEY = 'ef_intro';
const seen = remembered(KEY, 'sessionStorage');
const SKIPS = ['keydown', 'wheel', 'touchstart'] as const;
const ASKS = 'What if someone could help you';
/** Two marks, so each stays on a line of its own on any screen. */
const MARKED = ['get into grad', 'school abroad?'];
/** Seconds: the first word, and each one after it. The marks follow on. */
const FIRST_WORD = 0.3;
const EACH_WORD = 0.13;
const MARKED_FROM = FIRST_WORD + ASKS.split(' ').length * EACH_WORD;

/** Its way out, which the browser holds from the start and begins by itself. */
const leavingOf = (dialog: HTMLDialogElement) => {
  const animation = dialog.getAnimations()[0];
  if (!animation) return null;
  const begins = Number(animation.effect?.getTiming().delay);
  return { animation, msLeft: begins - Number(animation.currentTime) };
};

/** Goes straight to its way out, and takes the title that waits behind it along. */
function skip(dialog: HTMLDialogElement) {
  const { msLeft = 0 } = leavingOf(dialog) ?? {};
  if (msLeft <= 0) return;
  const moved = [
    ...dialog.getAnimations(),
    ...dialog.firstElementChild!.getAnimations(),
    ...(dialog.nextElementSibling?.getAnimations({ subtree: true }) ?? []),
  ];
  for (const animation of moved) animation.currentTime = Number(animation.currentTime) + msLeft;
}

/** The page is theirs again, from its title. */
function handOver(dialog: HTMLDialogElement) {
  dialog.close();
  dialog.nextElementSibling?.querySelector('h1')?.focus({ preventScroll: true });
}

function Cap() {
  return (
    <svg viewBox="0 0 80 64" width="100%" height="100%" focusable="false">
      <path className={styles.under} d="M22 30 L22 44 C22 50 58 50 58 44 L58 30" />
      <path className={styles.board} d="M40 10 L76 26 L40 42 L4 26 Z" />
      <circle className={styles.button} cx="40" cy="26" r="2.6" />
      <path className={styles.cord} d="M40 26 C52 30 62 32 64 38 L64 50" />
      <path className={styles.tassel} d="M61 48 L67 48 L68 58 L60 58 Z" />
    </svg>
  );
}

/**
 * The opening of the Mentees page, under five seconds. It starts before the first paint and
 * ends by itself in CSS, so a slow or failed script never leaves it covering the page. The
 * section after it waits its turn (--motion-wait). Without scripts it is not there at all.
 */
export function MenteeIntro() {
  const ref = useRef<HTMLDialogElement>(null);
  const isLive = useHydrated();

  useEffect(() => seen.subscribe(() => {}), []);
  useEffect(() => {
    const dialog = ref.current!;
    // Arrived by a link inside the site: the page's own script did not run.
    if (!dialog.dataset.intro)
      dialog.dataset.intro = seen.get() === null && !window.location.hash ? 'play' : 'no';
    if (dialog.dataset.intro !== 'play') return;
    seen.set('1');
    const leaving = leavingOf(dialog);
    // Over before scripts arrived, or a browser told to animate nothing, where it would never end.
    if (!leaving || leaving.animation.playState === 'finished') dialog.dataset.intro = 'over';
    if (!leaving || leaving.msLeft <= 0) return;
    dialog.showModal();
    const onSkip = ({ type }: Event) => {
      // Someone on a keyboard is shown where the focus went.
      if (type === 'keydown') dialog.dataset.keyed = '';
      skip(dialog);
    };
    SKIPS.forEach((name) => window.addEventListener(name, onSkip, { passive: true }));
    return () => {
      SKIPS.forEach((name) => window.removeEventListener(name, onSkip));
      dialog.close();
    };
  }, []);

  /** Only its own leaving counts, not what moves inside it. */
  const onItself =
    (then: (dialog: HTMLDialogElement) => void) => (event: AnimationEvent<HTMLDialogElement>) => {
      if (event.target === event.currentTarget) then(event.currentTarget);
    };

  return (
    <dialog
      ref={ref}
      aria-label="Welcome to EduFurther"
      className={styles.intro}
      // The script below marks it before React arrives.
      suppressHydrationWarning
      onCancel={(event) => skip(event.currentTarget)}
      onAnimationStart={onItself(handOver)}
      onAnimationEnd={onItself((dialog) => {
        dialog.dataset.intro = 'over';
      })}
    >
      <div className={styles.scene}>
        <div aria-hidden="true">
          <div className={cx('own-grid', styles.grid)} />
          <div className={styles.glow} />
          {CAPS.map(([left, size, drift, seconds, delay, height, turn, opacity, tone]) => (
            <span
              key={left}
              className={cx(styles.cap, styles[tone])}
              style={
                {
                  left: `${left}%`,
                  width: size,
                  opacity,
                  '--drift': `${drift}vw`,
                  '--height': `${height}vh`,
                  '--turn': `${turn}deg`,
                  '--motion-speed': `${seconds}s`,
                  ...motionDelay(delay),
                } as CSSProperties
              }
            >
              <Cap />
            </span>
          ))}
          {CONFETTI.map(([left, width, height, drift, turn, seconds, delay, tone], i) => (
            <i
              key={i}
              className={cx(styles.confetti, styles[tone])}
              style={
                {
                  left: `${left}%`,
                  width,
                  height,
                  '--drift': `${drift}vw`,
                  '--turn': `${turn}deg`,
                  '--motion-speed': `${seconds}s`,
                  ...motionDelay(delay),
                } as CSSProperties
              }
            />
          ))}
          <div className={styles.shade} />
        </div>
        <div className={cx('motion-appear', styles.top)}>
          <Logo tone="inverse" height={32} markOnPhones />
          <Button
            variant="text-on-dark"
            size="sm"
            className={styles.skip}
            onClick={() => skip(ref.current!)}
          >
            Skip intro
          </Button>
        </div>
        <p className={styles.question}>
          <AnimatedText text={ASKS} delay={FIRST_WORD} step={EACH_WORD} />{' '}
          {MARKED.map((words, i) => (
            <span key={words}>
              {i > 0 && ' '}
              <span
                className={cx('motion-word', styles.marked)}
                style={
                  {
                    ...motionDelay(MARKED_FROM + i * EACH_WORD),
                    '--sweep-at': `${1.6 + i * 0.2}s`,
                  } as CSSProperties
                }
              >
                <span className={styles.sweep} aria-hidden="true" />
                <span className={styles.words}>{words}</span>
              </span>
            </span>
          ))}
        </p>
        <div aria-hidden="true" className={cx('motion-appear', styles.foot)}>
          <ProgressTrack
            tone="dark"
            className={styles.track}
            bar={{ className: cx('motion-fill', styles.bar) }}
          />
          <span className={styles.count} />
        </div>
      </div>
      {!isLive && (
        <script
          // Our own function and a constant: nothing a visitor typed.
          dangerouslySetInnerHTML={{
            __html: `(${startIntro.toString()})(document.currentScript.parentElement,'${KEY}')`,
          }}
        />
      )}
    </dialog>
  );
}
