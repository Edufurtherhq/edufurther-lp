import { act } from '@testing-library/react';

/**
 * jsdom has no IntersectionObserver: this one is driven by the test. `show` speaks to the
 * last observer made, `cross` to whichever one watches that element.
 */
export function mockIntersection() {
  let notify: ((seen: boolean) => void) | undefined;
  const watching = new Map<Element, (seen: boolean) => void>();
  const disconnect = vi.fn();
  class FakeObserver {
    constructor(private callback: IntersectionObserverCallback) {
      notify = (seen) => this.tell(seen);
    }
    private tell(seen: boolean, target?: Element) {
      this.callback(
        [{ isIntersecting: seen, target } as IntersectionObserverEntry],
        this as unknown as IntersectionObserver,
      );
    }
    observe = (el: Element) => watching.set(el, (seen) => this.tell(seen, el));
    disconnect = disconnect;
  }
  vi.stubGlobal('IntersectionObserver', FakeObserver);
  return {
    show: (seen: boolean) => act(() => notify?.(seen)),
    cross: (el: Element, seen: boolean) => act(() => watching.get(el)!(seen)),
    disconnect,
  };
}

/** jsdom has no matchMedia either. */
export function mockReducedMotion(matches: boolean) {
  vi.stubGlobal('matchMedia', () => ({
    matches,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

/** Stands in for the browser's own, and returns what tells its watchers a size changed. */
export function mockResize(): () => void {
  const watchers = new Set<() => void>();
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(private changed: () => void) {}
      observe() {
        watchers.add(this.changed);
      }
      disconnect() {
        watchers.delete(this.changed);
      }
    },
  );
  return () => watchers.forEach((changed) => changed());
}
