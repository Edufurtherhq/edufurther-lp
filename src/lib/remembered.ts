import { consentGranted, subscribeConsent } from '@/lib/analytics/consentStore';

/**
 * One thing this visit remembers. It is kept on the device only after a yes to cookies, and
 * goes when that yes is taken back.
 */
export function remembered(key: string, area: 'localStorage' | 'sessionStorage') {
  let value: string | null = null;
  const listeners = new Set<() => void>();

  function storage(run: (store: Storage) => string | null | void): string | null {
    try {
      return run(window[area]) ?? null;
    } catch {
      return null; // Off or full: this visit still remembers.
    }
  }

  /** Matches the device to the answer: saved after a yes, gone after a no. */
  function sync() {
    if (!consentGranted()) storage((s) => s.removeItem(key));
    else if (value !== null) storage((s) => s.setItem(key, value as string));
  }

  return {
    get: () => value ?? (consentGranted() ? storage((s) => s.getItem(key)) : null),
    set(next: string | null) {
      value = next;
      sync();
      listeners.forEach((changed) => changed());
    },
    subscribe(changed: () => void) {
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
    },
  };
}
