'use client';

import { useSyncExternalStore } from 'react';
import type { Role, SignupRole } from '@/lib/links';

const KEY = 'ef_role';
const listeners = new Set<() => void>();

/** Told of a pill opened in a new tab from here (a set), or chosen in that tab (storage). */
function subscribe(changed: () => void) {
  listeners.add(changed);
  window.addEventListener('storage', changed);
  return () => {
    listeners.delete(changed);
    window.removeEventListener('storage', changed);
  };
}

/** Kept on this device only, so Home can offer the right sign-up. */
export function rememberRole(role: Role): void {
  try {
    localStorage.setItem(KEY, role);
  } catch {
    // Storage is off or full: Home falls back to mentee.
  }
  listeners.forEach((changed) => changed());
}

function read(): SignupRole {
  try {
    return localStorage.getItem(KEY) === 'mentor' ? 'mentor' : 'mentee';
  } catch {
    return 'mentee';
  }
}

export const useRememberedRole = (): SignupRole =>
  useSyncExternalStore(subscribe, read, () => 'mentee');
