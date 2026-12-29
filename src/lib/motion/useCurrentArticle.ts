'use client';

import { useEffect, useState } from 'react';

/** Which article, by its heading's id, crosses the middle of the screen, or null when none does. */
export function useCurrentArticle(ids: readonly string[]): string | null {
  const [crossing, setCrossing] = useState<readonly string[]>([]);
  const key = ids.join(' ');
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          const id = target.getAttribute('aria-labelledby')!;
          // Two that touch can both cross at once, and either may be the one to leave.
          setCrossing((was) => [
            ...was.filter((other) => other !== id),
            ...(isIntersecting ? [id] : []),
          ]);
        }),
      { rootMargin: '-50% 0px' },
    );
    key.split(' ').forEach((id) => {
      const article = document.getElementById(id)?.closest('article');
      if (article) observer.observe(article);
    });
    return () => observer.disconnect();
  }, [key]);
  return crossing.at(-1) ?? null;
}
