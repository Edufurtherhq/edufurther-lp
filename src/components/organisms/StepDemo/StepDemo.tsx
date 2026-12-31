'use client';

import { useId, type ReactNode } from 'react';
import type { IconName } from '@/components/atoms/Icon/iconNames';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { Looping } from '@/components/atoms/Looping/Looping';
import { ProgressTrack } from '@/components/atoms/ProgressTrack/ProgressTrack';
import { AppWindow } from '@/components/molecules/AppWindow/AppWindow';
import {
  SectionHeader,
  type SectionHeaderProps,
} from '@/components/molecules/SectionHeader/SectionHeader';
import { cx } from '@/lib/utils/cx';
import { DemoScreens } from './DemoScreens';
import styles from './StepDemo.module.css';
import { useSteps } from './useSteps';

export type DemoStep = {
  icon: IconName;
  title: string;
  body: string;
  /** What the app looks like then. A picture: put motion-loop on all that moves in it. */
  screen: ReactNode;
};

const LABEL = 'How it works';

type StepDemoProps = Pick<SectionHeaderProps, 'title'> & {
  /** Lets a link lead here: focus moves to the title. */
  id?: string;
  /** Can set --demo-pad, the air above and below, and --demo-eyebrow, the colour of its label. */
  className?: string;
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
export function StepDemo({ id, title, address, steps, className, children }: StepDemoProps) {
  const ownId = useId();
  const titleId = id ?? ownId;
  const { current, rested, choose, onPausedChange, barOf } = useSteps(steps.length);
  return (
    <section aria-labelledby={titleId} className={cx(styles.section, className)}>
      <Looping
        label={LABEL}
        onPausedChange={onPausedChange}
        className={cx('site-wrap cols-2', styles.demo)}
        buttonClassName={styles.pause}
      >
        <div className={styles.words}>
          <SectionHeader id={titleId} jumpTarget={id !== undefined} eyebrow={LABEL} title={title} />
          <ol className={cx('holds', styles.steps)}>
            {steps.map((step, i) => {
              const isOn = i === current;
              return (
                <li key={step.title} className={cx(styles.step, isOn && styles.on)}>
                  <IconTile
                    name={step.icon}
                    size={44}
                    iconSize={22}
                    tone={isOn ? 'action' : undefined}
                    className={styles.icon}
                  />
                  <div className={styles.text}>
                    <p className={cx('eyebrow', styles.number)}>Step {i + 1}</p>
                    <h3 className={styles.name}>
                      <button
                        type="button"
                        className={cx('card-link', styles.show)}
                        aria-current={isOn ? 'step' : undefined}
                        onClick={() => choose(i)}
                      >
                        {step.title}
                      </button>
                    </h3>
                    <div className={cx('fold', styles.more)} data-open={isOn || undefined}>
                      <p className={styles.body}>{step.body}</p>
                    </div>
                    <ProgressTrack className={styles.track} bar={barOf(i)} />
                  </div>
                </li>
              );
            })}
          </ol>
          {children && <div className={styles.way}>{children}</div>}
        </div>
        <AppWindow address={address} className="holds">
          <DemoScreens
            screens={steps.map((step) => step.screen)}
            current={current}
            rested={rested}
          />
        </AppWindow>
      </Looping>
    </section>
  );
}
