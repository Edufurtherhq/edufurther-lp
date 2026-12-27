'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type CopyState = 'idle' | 'copied' | 'failed';

/**
 * Copies text. "copied" clears after `resetMs`; "failed" stays until the next try,
 * because there is something to read and do. Browsers offer no clipboard
 * on plain http or in some in-app browsers: that reads as failed, never copied.
 */
export function useCopyText(resetMs: number) {
  const [state, setState] = useState<CopyState>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      clearTimeout(timer.current);
    };
  }, []);

  const copy = useCallback(
    async (text: string) => {
      let outcome: CopyState = 'copied';
      clearTimeout(timer.current);
      // So a second failure in a row is still a change on screen.
      setState('idle');
      try {
        if (!navigator.clipboard) throw new Error('no clipboard');
        await navigator.clipboard.writeText(text);
      } catch {
        outcome = 'failed';
        await new Promise((done) => setTimeout(done, 100));
      }
      if (!mounted.current) return;
      clearTimeout(timer.current);
      setState(outcome);
      if (outcome === 'copied') timer.current = setTimeout(() => setState('idle'), resetMs);
    },
    [resetMs],
  );
  return { state, copy };
}
