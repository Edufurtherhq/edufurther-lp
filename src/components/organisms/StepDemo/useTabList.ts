'use client';

import { useEffect, useId, useRef, type KeyboardEvent } from 'react';

type UseTabListProps = {
  count: number;
  /** Both from useSteps. */
  current: number;
  choose: (i: number) => void;
  /** One under the other: up and down move too. */
  vertical?: boolean;
};

/**
 * The WAI-ARIA tabs pattern, for steps that also go by themselves. Put `tabs` on the list as its
 * ref, and spread the others on the list, each tab and each panel.
 */
export function useTabList({ count, current, choose, vertical }: UseTabListProps) {
  const id = useId();
  const tabs = useRef<HTMLDivElement>(null);

  // On a phone the row is wider than the screen, and the current one may be out of sight.
  useEffect(() => {
    const row = tabs.current!;
    const [first, tab] = [row.children[0], row.children[current]] as HTMLElement[];
    row.scrollLeft = tab!.offsetLeft - first!.offsetLeft;
  }, [current]);

  const onKeyDown = (event: KeyboardEvent) => {
    // Alt and Left is the browser's Back, and so on.
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const last = count - 1;
    const next = current === last ? 0 : current + 1;
    const before = current === 0 ? last : current - 1;
    const to = {
      ArrowRight: next,
      ArrowLeft: before,
      Home: 0,
      End: last,
      ...(vertical && { ArrowDown: next, ArrowUp: before }),
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    choose(to);
    (tabs.current!.children[to] as HTMLElement).focus();
  };

  return {
    tabs,
    list: {
      role: 'tablist',
      'aria-orientation': vertical ? ('vertical' as const) : undefined,
      onKeyDown,
    },
    tab: (i: number) => ({
      type: 'button' as const,
      role: 'tab',
      id: `${id}-tab-${i}`,
      'aria-controls': `${id}-panel-${i}`,
      'aria-selected': i === current,
      tabIndex: i === current ? 0 : -1,
      onClick: () => choose(i),
    }),
    panel: (i: number) => ({
      role: 'tabpanel',
      id: `${id}-panel-${i}`,
      'aria-labelledby': `${id}-tab-${i}`,
      tabIndex: 0,
    }),
  };
}
