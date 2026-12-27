'use client';

import { useEffect, useRef } from 'react';
import { useInView } from '@/lib/motion/useInView';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';
import styles from './CountUp.module.css';

const DURATION_MS = 2000;

type CountUpProps = {
  value: number;
  decimals?: 0 | 1;
  /** Seconds, so tiles in a row start one after another. */
  delay?: number;
  prefix?: string;
  suffix?: string;
};

function format(value: number, decimals: number) {
  return value.toLocaleString('en-GB', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Counts from 0 once, when 30% of it shows. The page is sent with the final
 * number, which is also all a screen reader hears; only the drawn digits move.
 */
export function CountUp({
  value,
  decimals = 0,
  delay = 0,
  prefix = '',
  suffix = '',
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, threshold: 0.3 });
  const final = `${prefix}${format(value, decimals)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || inView === null) return;
    if (prefersReducedMotion()) return;
    const draw = (n: number) => {
      el.textContent = `${prefix}${format(n, decimals)}${suffix}`;
    };
    draw(0);
    if (!inView) return;
    let frame = 0;
    const start = performance.now() + delay * 1000;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / DURATION_MS));
      draw(value * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      draw(value);
    };
  }, [inView, value, decimals, delay, prefix, suffix]);

  return (
    <span className={styles.wrap}>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden="true">
        {final}
      </span>
    </span>
  );
}
