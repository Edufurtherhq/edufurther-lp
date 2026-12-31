import type { ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import styles from './DemoScreens.module.css';

type DemoScreensProps = {
  /** One for each step. A picture: put motion-loop on all that moves in it. */
  screens: readonly ReactNode[];
  /** From useSteps. */
  current: number;
  rested: number | null;
};

/** What the app looks like at each step, in an AppWindow. --screens-h: how tall it is. */
export const DemoScreens = ({ screens, current, rested }: DemoScreensProps) => (
  <div className={styles.screens}>
    {screens.map((screen, i) => (
      // Hidden ones are not drawn, so each starts afresh when its turn comes.
      <div
        key={i}
        hidden={i !== current}
        // Its short entrance always finishes, or a stop would leave it half faded in.
        className={cx('motion-rise', styles.screen, i === rested && styles.rest)}
      >
        {screen}
      </div>
    ))}
  </div>
);
