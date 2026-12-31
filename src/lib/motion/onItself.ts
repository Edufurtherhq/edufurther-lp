import type { AnimationEvent } from 'react';

/** For an animation event: only the element's own counts, not one of what moves inside it. */
export const onItself =
  <T extends Element>(then: (el: T) => void) =>
  (event: AnimationEvent<T>) => {
    if (event.target === event.currentTarget) then(event.currentTarget);
  };
