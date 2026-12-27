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

export function subscribeConsent(changed: () => void) {
  listeners.add(changed);
  return () => {
    listeners.delete(changed);
  };
}

export const useConsent = (): ConsentState =>
  useSyncExternalStore(subscribeConsent, current, () => SERVER);

/** Tests only: a fresh page load. */
export function resetConsentForTests() {
  state = null;
}
