'use client';

import type { ReactNode } from 'react';
import type { IconName } from '@/components/atoms/Icon/iconNames';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { Looping } from '@/components/atoms/Looping/Looping';
import { ProgressTrack } from '@/components/atoms/ProgressTrack/ProgressTrack';
import { twoDigits } from '@/lib/format';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import { useSteps } from '../StepDemo/useSteps';
import { useTabList } from '../StepDemo/useTabList';
import tabStyles from '../StepDemo/tabList.module.css';
import styles from './StageTabs.module.css';

type Stage = {
  name: string;
  /** What it is like for the student. */
  says: string;
  icon: IconName;
  /** What a partner can do then. */
  offer: string;
  /** A picture of it. */
  scene: ReactNode;
};

type StageTabsProps = {
  /** What the tabs are, for someone who cannot see them. */
  label: string;
  /** Over each offer. */
  eyebrow: string;
  stages: readonly Stage[];
};

/**
 * Stages one under the other, and what goes with the current one beside them. They move on by
 * themselves as the tools on the Mentors page do, and stay longer on one that was chosen.
 */
export function StageTabs({ label, eyebrow, stages }: StageTabsProps) {
  const { current, isChosen, choose, onPausedChange, barOf } = useSteps(stages.length);
  const { tabs, list, tab, panel } = useTabList({
    count: stages.length,
    current,
    choose,
    vertical: true,
  });
  return (
    <Looping
      label={label}
      onPausedChange={onPausedChange}
      buttonClassName={styles.pause}
      className={cx('cols-2', styles.stages)}
    >
      <div
        ref={tabs}
        {...list}
        aria-label={label}
        className={cx('holds', tabStyles.row, styles.tabs)}
      >
        {stages.map(({ name, says }, i) => (
          <button key={name} {...tab(i)} className={cx(styles.tab, i === current && styles.on)}>
            <span aria-hidden="true" className={styles.number}>
              {twoDigits(i + 1)}
            </span>
            <span className={styles.words}>
              <span className={styles.name}>{name}</span>
              <span className={cx('fold', styles.says)} data-open={i === current || undefined}>
                <span>{says}</span>
              </span>
            </span>
            <ProgressTrack
              tone="dark"
              className={styles.track}
              bar={barOf(i, cx(tabStyles.bar, isChosen && tabStyles.longer))}
            />
          </button>
        ))}
      </div>
      <div className={cx('own-grid holds', styles.stage)}>
        {stages.map(({ name, says, icon, offer, scene }, i) => {
          const isOn = i === current;
          return (
            <div
              key={name}
              {...panel(i)}
              className={cx(tabStyles.panel, styles.panel, isOn && tabStyles.shown)}
            >
              <div className={styles.offer}>
                <IconTile
                  name={icon}
                  size={52}
                  iconSize={28}
                  tone="action"
                  className={styles.icon}
                />
                <p className={styles.about}>{says}</p>
                <p className={cx('eyebrow', styles.eyebrow)}>{eyebrow}</p>
                <h3 className={styles.title}>{offer}</h3>
              </div>
              <div
                aria-hidden="true"
                className={cx(styles.scene, isOn && 'motion-rise')}
                style={motionDelay(0.2)}
              >
                {scene}
              </div>
            </div>
          );
        })}
      </div>
    </Looping>
  );
}
