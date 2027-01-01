'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import styles from './SideScroll.module.css';

type SideScrollProps = {
  /** What is inside, for someone who cannot see it. */
  label: string;
  className?: string;
  children: ReactNode;
};

/**
 * Scrolls sideways when what is inside is wider than it. Then it takes focus, for the arrow
 * keys; while everything fits there is nothing to stop at.
 */
export function SideScroll({ label, className, children }: SideScrollProps) {
  const box = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(true);
  useEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    // It also looks once straight away.
    const resized = new ResizeObserver(() => setScrolls(el.scrollWidth > el.clientWidth));
    // What is inside can grow on its own, as when the font arrives.
    for (const one of [el, ...el.children]) resized.observe(one);
    return () => resized.disconnect();
  }, []);
  return (
    <div
      ref={box}
      className={cx(styles.scroll, className)}
      {...(scrolls ? { role: 'region', 'aria-label': label, tabIndex: 0 } : {})}
    >
      {children}
    </div>
  );
}
