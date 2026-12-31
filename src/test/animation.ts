import { fireEvent } from '@testing-library/react';

/** jsdom has no AnimationEvent, so React listens for the old name there. */
export const fireAnimation = (on: Element, name: 'Start' | 'End' | 'Iteration') =>
  fireEvent(on, new Event(`webkitAnimation${name}`, { bubbles: true }));
