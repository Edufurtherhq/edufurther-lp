'use client';

import { useId, useState, type ReactNode } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import type { IconName } from '@/components/atoms/Icon/iconNames';
import { Looping } from '@/components/atoms/Looping/Looping';
import { AppWindow } from '@/components/molecules/AppWindow/AppWindow';
import {
  SectionHeader,
  type SectionHeaderProps,
} from '@/components/molecules/SectionHeader/SectionHeader';
import { cx } from '@/lib/utils/cx';
import styles from './StepDemo.module.css';

export type DemoStep = {
  icon: IconName;
  title: string;
  body: string;
  /** What the app looks like then. A picture: put motion-loop on all that moves in it. */
  screen: ReactNode;
};

type StepDemoProps = Pick<SectionHeaderProps, 'title'> & {
  id?: string;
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
export function StepDemo({ id, title, address, steps, children }: StepDemoProps) {
  const ownId = useId();
  const titleId = id ?? ownId;
  const [current, setCurrent] = useState(0);
  return (
    <section aria-labelledby={titleId} className={styles.section}>
      <Looping
        label="How it works"
        className={cx('site-wrap cols-2', styles.demo)}
        buttonClassName={styles.pause}
      >
        <div className={styles.words}>
          <SectionHeader
            id={titleId}
            jumpTarget={id !== undefined}
            eyebrow="How it works"
            title={title}
          />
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
                        onClick={() => setCurrent(i)}
                      >
                        {step.title}
                      </button>
                    </h3>
                    <div className={styles.more}>
                      <p className={styles.body}>{step.body}</p>
                    </div>
                    <span className={styles.track}>
                      {isOn && (
                        <span
                          className={cx('motion-loop motion-fill', styles.bar)}
                          // Its end is what moves the demo on, so whatever holds it holds that too.
                          onAnimationEnd={() => setCurrent((i + 1) % steps.length)}
                        />
                      )}
                    </span>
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
                className={cx('motion-loop motion-rise', styles.screen)}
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
