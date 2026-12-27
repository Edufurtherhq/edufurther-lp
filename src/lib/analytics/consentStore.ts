'use client';

import { useSyncExternalStore } from 'react';
import { readConsent, writeConsent, type ConsentAnswer, type ConsentMethod } from './consent';

type ConsentState = {
  answer: ConsentAnswer | null;
  /** The banner shows: nobody has answered, or they asked to change it. */
  asking: boolean;
};

const SERVER: ConsentState = { answer: null, asking: false };
let state: ConsentState | null = null;
const listeners = new Set<() => void>();

function current(): ConsentState {
  if (!state) {
    const answer = readConsent();
    state = { answer, asking: answer === null };
  }
  return state;
}

function set(next: ConsentState) {
  state = next;
  listeners.forEach((changed) => changed());
}

export const consentGranted = (): boolean => current().answer?.granted === true;
export const answerConsent = (method: ConsentMethod) =>
  set({ answer: writeConsent(method), asking: false });
/** Taking a yes back has to be as easy as giving it. */
export const askConsentAgain = () => set({ ...current(), asking: true });

/**
 * The app and other tabs write the same cookie, and a cookie announces nothing,
 * so it is read again on the way back here. No cookie is not an answer: a
 * browser that blocks them would be asked on every visit to the tab.
 */
function refresh() {
  const answer = readConsent();
  if (answer && answer.granted !== current().answer?.granted) set({ answer, asking: false });
}

const RETURNS = ['focus', 'pageshow', 'visibilitychange'];

export function subscribeConsent(changed: () => void) {
  if (listeners.size === 0) RETURNS.forEach((e) => window.addEventListener(e, refresh));
  listeners.add(changed);
  return () => {
    listeners.delete(changed);
    if (listeners.size === 0) RETURNS.forEach((e) => window.removeEventListener(e, refresh));
  };
}

export const useConsent = (): ConsentState =>
  useSyncExternalStore(subscribeConsent, current, () => SERVER);

/** Tests only: a fresh page load. */
export function resetConsentForTests() {
  state = null;
}
