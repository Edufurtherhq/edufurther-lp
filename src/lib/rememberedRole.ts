'use client';

import { useSyncExternalStore } from 'react';
import type { Role, SignupRole } from '@/lib/links';

const KEY = 'ef_role';
const never = () => () => {};

/** Kept on this device only, so Home can offer the right sign-up. */
export function rememberRole(role: Role): void {
  try {
    localStorage.setItem(KEY, role);
  } catch {
    // Storage is off or full: Home falls back to mentee.
  }
}

function read(): SignupRole {
  try {
    return localStorage.getItem(KEY) === 'mentor' ? 'mentor' : 'mentee';
  } catch {
    return 'mentee';
  }
}

export const useRememberedRole = (): SignupRole =>
  useSyncExternalStore(never, read, () => 'mentee');
