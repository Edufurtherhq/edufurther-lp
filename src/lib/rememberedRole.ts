'use client';

import { useSyncExternalStore } from 'react';
import type { Role, SignupRole } from '@/lib/links';

// In memory, for this visit: nothing is stored on a device before a yes to cookies.
let chosen: Role | null = null;
const listeners = new Set<() => void>();

function subscribe(changed: () => void) {
  listeners.add(changed);
  return () => {
    listeners.delete(changed);
  };
}

/** So Home can offer the right sign-up. */
export function rememberRole(role: Role | null): void {
  chosen = role;
  listeners.forEach((changed) => changed());
}

/** A partner has no sign-up, so Home asks them as it asks anyone. */
export const useRememberedRole = (): SignupRole =>
  useSyncExternalStore(
    subscribe,
    () => (chosen === 'mentor' ? 'mentor' : 'mentee'),
    () => 'mentee',
  );
