'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { useInView } from '@/lib/motion/useInView';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import { cx } from '@/lib/utils/cx';
import styles from './Marquee.module.css';

type MarqueeProps = {
  /** What the row holds, e.g. "Schools our mentors study at". Names the row and its button. */
  label: string;
  /** Seconds for one full pass. */
  speed?: number;
  reverse?: boolean;
  /** Space between items, and between the last and the first. */
  gap?: 'md' | 'xl';
  /** Fade the two ends. */
  fade?: boolean;
  children: ReactNode;
};

/**
 * A row that moves on its own. It stops under the pointer, on keyboard focus,
 * off screen, and with its button: anything moving for over five seconds needs a
 * way to stop it that works without a mouse (WCAG 2.2.2). With reduced motion it
 * is a plain row to scroll.
 */
export function Marquee({
  label,
  speed = 45,
  reverse,
  gap = 'md',
  fade = true,
  children,
}: MarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  return (
    <div
      ref={ref}
      {...(reduced ? {} : { role: 'group', 'aria-label': label })}
      className={cx(styles.marquee, styles[gap])}
      data-inview={inView ?? undefined}
      data-paused={paused || undefined}
    >
      <div
        className={cx(styles.viewport, fade && styles.fade)}
        onFocus={(e) => e.target.scrollIntoView?.({ block: 'nearest', inline: 'nearest' })}
        onBlur={(e) => {
          // Focus scrolled the row; left there, the loop would show its empty end.
          if (!reduced && !e.currentTarget.contains(e.relatedTarget))
            e.currentTarget.scrollLeft = 0;
        }}
        // A row that scrolls must be reachable by keyboard; one that moves need not be.
        {...(reduced ? { tabIndex: 0, role: 'group', 'aria-label': label } : {})}
      >
        <div
          className={cx(styles.track, reverse && styles.reverse, 'motion-marquee')}
          style={{ '--motion-speed': `${speed}s` } as CSSProperties}
        >
          <div className={styles.set}>{children}</div>
          {/* The same row again, so the loop has no gap. */}
          <div className={cx(styles.set, styles.copy)} aria-hidden="true" inert>
            {children}
          </div>
        </div>
      </div>
      <button
        type="button"
        className={styles.toggle}
        aria-label={`${paused ? 'Play' : 'Pause'}: ${label}`}
        onClick={() => setPaused((p) => !p)}
      >
        <Icon name={paused ? 'play_arrow' : 'pause'} size={20} />
      </button>
    </div>
  );
}
