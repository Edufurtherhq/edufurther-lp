'use client';

import { useSyncExternalStore } from 'react';
import type { Role, SignupRole } from '@/lib/links';
import { remembered } from './remembered';

const role = remembered('ef_role', 'localStorage');

/** So Home can offer the right sign-up. */
export const rememberRole = (chosen: Role | null): void => role.set(chosen);

/** A partner has no sign-up, so Home asks them as it asks anyone. */
const read = (): SignupRole => (role.get() === 'mentor' ? 'mentor' : 'mentee');

export const useRememberedRole = (): SignupRole =>
  useSyncExternalStore(role.subscribe, read, () => 'mentee');
