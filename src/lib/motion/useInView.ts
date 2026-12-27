'use client';

import { useEffect, useState, type RefObject } from 'react';

type Options = {
  /** Stay true after the first time (count-up, reveals). Off for loops, which pause again. */
  once?: boolean;
  /** How much must show, 0 to 1. */
  threshold?: number;
};

/**
 * Whether the element is on screen: null until the browser says. Where
 * IntersectionObserver is missing it stays null, and callers show the final state.
 */
export function useInView(
  ref: RefObject<Element | null>,
  { once = false, threshold = 0 }: Options = {},
): boolean | null {
  const [inView, setInView] = useState<boolean | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries[entries.length - 1]?.isIntersecting ?? false;
        setInView(seen);
        if (seen && once) observer.disconnect();
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, once, threshold]);
  return inView;
}
