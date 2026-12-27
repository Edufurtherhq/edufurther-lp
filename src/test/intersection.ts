import { act } from '@testing-library/react';

/** jsdom has no IntersectionObserver: this one is driven by the test. */
export function mockIntersection() {
  let notify: ((seen: boolean) => void) | undefined;
  const disconnect = vi.fn();
  class FakeObserver {
    constructor(callback: IntersectionObserverCallback) {
      notify = (seen) =>
        callback(
          [{ isIntersecting: seen } as IntersectionObserverEntry],
          this as unknown as IntersectionObserver,
        );
    }
    observe = vi.fn();
    disconnect = disconnect;
  }
  vi.stubGlobal('IntersectionObserver', FakeObserver);
  return { show: (seen: boolean) => act(() => notify?.(seen)), disconnect };
}

/** jsdom has no matchMedia either. */
export function mockReducedMotion(matches: boolean) {
  vi.stubGlobal('matchMedia', () => ({
    matches,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}
