'use client';

import { useId, useState, type ReactNode } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import type { IconName } from '@/components/atoms/Icon/iconNames';
import { Looping } from '@/components/atoms/Looping/Looping';
import { ProgressTrack } from '@/components/atoms/ProgressTrack/ProgressTrack';
import { AppWindow } from '@/components/molecules/AppWindow/AppWindow';
import {
  SectionHeader,
  type SectionHeaderProps,
} from '@/components/molecules/SectionHeader/SectionHeader';
import { useHydrated } from '@/lib/useHydrated';
import { cx } from '@/lib/utils/cx';
import styles from './StepDemo.module.css';

export type DemoStep = {
  icon: IconName;
  title: string;
  body: string;
  /** What the app looks like then. A picture: put motion-loop on all that moves in it. */
  screen: ReactNode;
};

const LABEL = 'How it works';

type StepDemoProps = Pick<SectionHeaderProps, 'title'> & {
  /** In the window's address bar. */
  address: string;
  steps: readonly DemoStep[];
  /** The way in, under the steps. */
  children?: ReactNode;
};

/**
 * How it works, step by step, beside the app doing it. It moves on by itself, holds while
 * someone points at it or is on it with a keyboard, and any step can be chosen. With reduced
 * motion it moves only when a step is chosen.
 */
export function StepDemo({ title, address, steps, children }: StepDemoProps) {
  const titleId = useId();
  const isLive = useHydrated();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  /** The step chosen while paused, which shows its last moment. */
  const [rested, setRested] = useState<number | null>(null);
  return (
    <section aria-labelledby={titleId} className={styles.section}>
      <Looping
        label={LABEL}
        onPausedChange={(paused) => {
          setIsPaused(paused);
          setRested(null);
        }}
        className={cx('site-wrap cols-2', styles.demo)}
        buttonClassName={styles.pause}
      >
        <div className={styles.words}>
          <SectionHeader id={titleId} eyebrow={LABEL} title={title} />
          <ol className={styles.steps}>
            {steps.map((step, i) => {
              const isOn = i === current;
              return (
                <li key={step.title} className={cx(styles.step, isOn && styles.on)}>
                  <span className={styles.icon}>
                    <Icon name={step.icon} size={22} />
                  </span>
                  <div className={styles.text}>
                    <p className={cx('eyebrow', styles.number)}>Step {i + 1}</p>
                    <h3 className={styles.name}>
                      <button
                        type="button"
                        className={cx('card-link', styles.show)}
                        aria-current={isOn ? 'step' : undefined}
                        onClick={() => {
                          setCurrent(i);
                          if (isPaused && !isOn) setRested(i);
                        }}
                      >
                        {step.title}
                      </button>
                    </h3>
                    <div className={styles.more}>
                      <p className={styles.body}>{step.body}</p>
                    </div>
                    {/* Its end is what moves the demo on, so whatever holds it holds that too. It
                        waits for React, or it could end with nobody listening. */}
                    <ProgressTrack
                      className={styles.track}
                      bar={
                        isOn && isLive
                          ? {
                              className: cx('motion-loop motion-fill', styles.bar),
                              onAnimationEnd: () => setCurrent((i + 1) % steps.length),
                            }
                          : null
                      }
                    />
                  </div>
                </li>
              );
            })}
          </ol>
          {children && <div className={styles.way}>{children}</div>}
        </div>
        <AppWindow address={address} className={styles.window}>
          <div className={styles.screens}>
            {steps.map((step, i) => (
              // Hidden ones are not drawn, so each starts afresh when its turn comes.
              <div
                key={step.title}
                hidden={i !== current}
                // Its short entrance always finishes, or a stop would leave it half faded in.
                className={cx('motion-rise', styles.screen, i === rested && styles.rest)}
              >
                {step.screen}
              </div>
            ))}
          </div>
        </AppWindow>
      </Looping>
    </section>
  );
}
