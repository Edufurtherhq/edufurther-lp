'use client';

import type { ReactNode } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import type { IconName } from '@/components/atoms/Icon/iconNames';
import { Looping } from '@/components/atoms/Looping/Looping';
import { ProgressTrack } from '@/components/atoms/ProgressTrack/ProgressTrack';
import { AppWindow } from '@/components/molecules/AppWindow/AppWindow';
import { SectionHeader } from '@/components/molecules/SectionHeader/SectionHeader';
import { twoDigits } from '@/lib/format';
import { cx } from '@/lib/utils/cx';
import { DemoScreens } from '../StepDemo/DemoScreens';
import { useSteps } from '../StepDemo/useSteps';
import { useTabList } from '../StepDemo/useTabList';
import tabStyles from '../StepDemo/tabList.module.css';
import styles from './ToolTabs.module.css';

/** The app's own menu, for a mentor. */
const MENU = [
  { name: 'Home', icon: 'home' },
  { name: 'Bookings', icon: 'schedule' },
  { name: 'Messages', icon: 'chat' },
  { name: 'Calendar', icon: 'calendar_month' },
  { name: 'Sessions', icon: 'event_note' },
  { name: 'Settings', icon: 'settings' },
] as const satisfies readonly { name: string; icon: IconName }[];

type Tool = {
  name: string;
  title: string;
  body: string;
  /** Where in the app's menu it is. Without one, it has the window to itself. */
  page?: (typeof MENU)[number]['name'];
  /** What the app looks like then. A picture: put motion-loop on all that moves in it. */
  screen: ReactNode;
};

type ToolTabsProps = {
  /** What the tabs are, for someone who cannot see them. */
  label: string;
  /** In the window's address bar. */
  address: string;
  tools: readonly Tool[];
};

/**
 * Tabs, each with its words and the app beside them. They move on by themselves every seven
 * seconds, and stay twice as long on one that was chosen. They hold while someone points at them
 * or is on them with a keyboard, and with reduced motion they move only when chosen.
 */
export function ToolTabs({ label, address, tools }: ToolTabsProps) {
  const { current, rested, isChosen, choose, onPausedChange, barOf } = useSteps(tools.length);
  const { tabs, list, tab, panel } = useTabList({ count: tools.length, current, choose });
  const { page } = tools[current]!;

  return (
    <Looping label={label} onPausedChange={onPausedChange} className={styles.tools}>
      <div
        ref={tabs}
        {...list}
        aria-label={label}
        className={cx('holds', tabStyles.row, styles.tabs)}
      >
        {tools.map(({ name }, i) => {
          const isOn = i === current;
          return (
            <button key={name} {...tab(i)} className={cx(styles.tab, isOn && styles.on)}>
              <ProgressTrack
                tone="dark"
                bar={barOf(i, cx(tabStyles.bar, isChosen && tabStyles.longer))}
              />
              <span className={styles.name}>
                <span aria-hidden="true" className={styles.number}>
                  {twoDigits(i + 1)}
                </span>
                {name}
              </span>
            </button>
          );
        })}
      </div>
      <div className={cx('cols-2 holds', styles.body)}>
        <div className={styles.words}>
          {tools.map(({ name, title, body }, i) => (
            <div
              key={name}
              {...panel(i)}
              className={cx(
                tabStyles.panel,
                styles.panel,
                i === current && cx(tabStyles.shown, styles.shown),
              )}
            >
              <SectionHeader
                as="h3"
                tone="dark"
                eyebrow={`${twoDigits(i + 1)} · ${name}`}
                title={title}
                lead={body}
              />
            </div>
          ))}
        </div>
        <AppWindow address={address} className={styles.window}>
          <div className={cx(styles.app, page && styles.withMenu)}>
            {page && (
              <div className={styles.menu}>
                {MENU.map(({ name, icon }) => (
                  <span key={name} className={cx(styles.item, name === page && styles.here)}>
                    <Icon name={icon} size={20} />
                    {name}
                  </span>
                ))}
              </div>
            )}
            <DemoScreens
              screens={tools.map((tool) => tool.screen)}
              current={current}
              rested={rested}
            />
          </div>
        </AppWindow>
      </div>
    </Looping>
  );
}
