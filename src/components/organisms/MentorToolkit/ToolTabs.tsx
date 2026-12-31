'use client';

import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react';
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
  const id = useId();
  const tabs = useRef<HTMLDivElement>(null);
  const { current, rested, isChosen, choose, onPausedChange, barOf } = useSteps(tools.length);
  const { page } = tools[current]!;

  // On a phone the row is wider than the screen, and the current one may be out of sight.
  useEffect(() => {
    const row = tabs.current!;
    const [first, tab] = [row.children[0], row.children[current]] as HTMLElement[];
    row.scrollLeft = tab!.offsetLeft - first!.offsetLeft;
  }, [current]);

  const onKeyDown = (event: KeyboardEvent) => {
    // Alt and Left is the browser's Back, and so on.
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const last = tools.length - 1;
    const to = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    choose(to);
    (tabs.current!.children[to] as HTMLElement).focus();
  };

  return (
    <Looping label={label} onPausedChange={onPausedChange} className={styles.tools}>
      <div
        ref={tabs}
        role="tablist"
        aria-label={label}
        className={styles.tabs}
        onKeyDown={onKeyDown}
      >
        {tools.map(({ name }, i) => {
          const isOn = i === current;
          return (
            <button
              key={name}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-controls={`${id}-panel-${i}`}
              aria-selected={isOn}
              tabIndex={isOn ? 0 : -1}
              className={cx(styles.tab, isOn && styles.on)}
              onClick={() => choose(i)}
            >
              <ProgressTrack
                tone="dark"
                bar={barOf(i, cx(styles.bar, isChosen && styles.longer))}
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
      <div className={cx('cols-2', styles.body)}>
        <div className={styles.words}>
          {tools.map(({ name, title, body }, i) => (
            <div
              key={name}
              role="tabpanel"
              id={`${id}-panel-${i}`}
              aria-labelledby={`${id}-tab-${i}`}
              tabIndex={0}
              className={cx(styles.panel, i === current && styles.shown)}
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
