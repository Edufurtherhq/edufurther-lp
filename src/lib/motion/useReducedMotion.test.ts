import { act, renderHook } from '@testing-library/react';
import { useReducedMotion } from './useReducedMotion';

afterEach(() => vi.unstubAllGlobals());

it('follows the setting when it changes while the page is open', () => {
  let change = () => {};
  const list = {
    matches: false,
    addEventListener: (_: string, f: () => void) => (change = f),
    removeEventListener: vi.fn(),
  };
  vi.stubGlobal('matchMedia', () => list);
  const { result, unmount } = renderHook(() => useReducedMotion());
  expect(result.current).toBe(false);
  list.matches = true;
  act(() => change());
  expect(result.current).toBe(true);
  unmount();
  expect(list.removeEventListener).toHaveBeenCalled();
});
