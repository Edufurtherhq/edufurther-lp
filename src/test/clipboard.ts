/** For a story's beforeEach: a browser that cannot copy, as inside some apps. */
export function withoutClipboard() {
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
  return () => {
    Reflect.deleteProperty(navigator, 'clipboard');
  };
}
