'use client';

import { useState } from 'react';
import { useHydrated } from '@/lib/useHydrated';
import { cx } from '@/lib/utils/cx';

/**
 * Steps that go by one after another inside a Looping, where any can be chosen. The end of the
 * current one's bar moves it on, so whatever holds the bar holds the steps too, and with
 * reduced motion they move only when chosen.
 */
export function useSteps(count: number) {
  const isLive = useHydrated();
  const [current, setCurrent] = useState(0);
  const [isChosen, setIsChosen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  /** The step chosen while paused, which shows its last moment. */
  const [rested, setRested] = useState<number | null>(null);
  return {
    current,
    rested,
    /** Someone picked the current one. It did not just come round. */
    isChosen,
    choose: (i: number) => {
      setCurrent(i);
      setIsChosen(true);
      if (isPaused && i !== current) setRested(i);
    },
    /** For the Looping. */
    onPausedChange: (paused: boolean) => {
      setIsPaused(paused);
      setRested(null);
    },
    /** For a step's ProgressTrack. It waits for React, or it could end with nobody listening. */
    barOf: (i: number, className?: string) =>
      i === current && isLive
        ? {
            className: cx('motion-loop motion-fill', className),
            onAnimationEnd: () => {
              setCurrent((i + 1) % count);
              setIsChosen(false);
            },
          }
        : null,
  };
}
