'use client';

import { useEffect, useState } from 'react';

/** Which article, by its heading's id, crosses the middle of the screen, or null when none does. */
export function useCurrentArticle(ids: readonly string[]): string | null {
  const [current, setCurrent] = useState<string | null>(null);
  const key = ids.join(' ');
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          const id = target.getAttribute('aria-labelledby');
          setCurrent((was) => (isIntersecting ? id : was === id ? null : was));
        }),
      { rootMargin: '-50% 0px' },
    );
    key.split(' ').forEach((id) => {
      const article = document.getElementById(id)?.closest('article');
      if (article) observer.observe(article);
    });
    return () => observer.disconnect();
  }, [key]);
  return current;
}
