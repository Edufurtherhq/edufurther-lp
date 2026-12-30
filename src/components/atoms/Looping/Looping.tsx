'use client';

import { useRef, useState, type ComponentPropsWithoutRef } from 'react';
import { useInView } from '@/lib/motion/useInView';
import { PauseButton } from '../PauseButton/PauseButton';

type LoopingProps = ComponentPropsWithoutRef<'div'> & {
  /** What moves, e.g. "Map". Names its button. */
  label: string;
  /** Moves the button from the bottom right corner. */
  buttonClassName?: string;
  /** The button was pressed. */
  onPausedChange?: (paused: boolean) => void;
};

/**
 * Something that keeps moving, with the button that stops it (WCAG 2.2.2). It also stops
 * off screen. Put motion-loop on every part that moves.
 */
export function Looping({
  label,
  buttonClassName,
  onPausedChange,
  children,
  ...div
}: LoopingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [paused, setPaused] = useState(false);
  return (
    <div {...div} ref={ref} data-motion="" data-still={paused || inView === false || undefined}>
      {children}
      <PauseButton
        label={label}
        paused={paused}
        onToggle={() => {
          setPaused(!paused);
          onPausedChange?.(!paused);
        }}
        className={buttonClassName}
      />
    </div>
  );
}
