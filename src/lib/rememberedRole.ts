'use client';

import { useSyncExternalStore } from 'react';
import { consentGranted, subscribeConsent } from '@/lib/analytics/consentStore';
import type { Role, SignupRole } from '@/lib/links';

const KEY = 'ef_role';
// For this visit. It is kept on the device only after a yes to cookies.
let chosen: Role | null = null;
const listeners = new Set<() => void>();

function storage(run: (store: Storage) => string | null | void): string | null {
  try {
    return run(localStorage) ?? null;
  } catch {
    return null; // Off or full: this visit still remembers.
  }
}

/** Matches the device to the answer: saved after a yes, gone after a no. */
function sync() {
  if (!consentGranted()) storage((s) => s.removeItem(KEY));
  else if (chosen) storage((s) => s.setItem(KEY, chosen as string));
}

function subscribe(changed: () => void) {
  sync(); // The yes may have been taken back in the app since the last visit.
  listeners.add(changed);
  const stop = subscribeConsent(() => {
    sync();
    changed();
  });
  return () => {
    listeners.delete(changed);
    stop();
  };
}

/** So Home can offer the right sign-up. */
export function rememberRole(role: Role | null): void {
  chosen = role;
  sync();
  listeners.forEach((changed) => changed());
}

/** A partner has no sign-up, so Home asks them as it asks anyone. */
function read(): SignupRole {
  const role = chosen ?? (consentGranted() ? storage((s) => s.getItem(KEY)) : null);
  return role === 'mentor' ? 'mentor' : 'mentee';
}

export const useRememberedRole = (): SignupRole =>
  useSyncExternalStore(subscribe, read, () => 'mentee');
