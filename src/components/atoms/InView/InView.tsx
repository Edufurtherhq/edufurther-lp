'use client';

import { useRef, type ReactNode } from 'react';
import { useInView } from '@/lib/motion/useInView';

type InViewProps = {
  /** For reveals: they play once. Without it, a marquee pauses and a dot starts over each time. */
  once?: boolean;
  threshold?: number;
  className?: string;
  children: ReactNode;
};

/** Starts the motion.css animations inside it when seen, and pauses them off screen. */
export function InView({ once, threshold, className, children }: InViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, threshold });
  return (
    <div ref={ref} className={className} data-inview={inView ?? undefined}>
      {children}
    </div>
  );
}
