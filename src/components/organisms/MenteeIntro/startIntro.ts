/**
 * Whether the opening plays for someone whose browser has just loaded this page: not after a
 * refresh or a trip back, on a link to one part of the page, or for anyone who has seen it this
 * visit. It runs as text in the page, before the first paint, so it may use nothing from
 * outside itself.
 */
export function startIntro(dialog: HTMLElement, key: string): void {
  const [arrival] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  let seen = false;
  try {
    seen = sessionStorage.getItem(key) !== null;
  } catch {
    // Storage is off.
  }
  const isNew = !arrival || arrival.type === 'navigate';
  dialog.dataset.intro = isNew && !seen && !location.hash ? 'play' : 'no';
}
