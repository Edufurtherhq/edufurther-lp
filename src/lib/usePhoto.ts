'use client';

import { useState } from 'react';

/** The photo to draw, or null when there is none or it would not load: show initials then. */
export function usePhoto(src: string | null | undefined) {
  // Remembers which photo failed, so a new one gets its own try.
  const [failed, setFailed] = useState<string | null>(null);
  return {
    photo: src && failed !== src ? src : null,
    onError: () => setFailed(src ?? null),
  };
}
