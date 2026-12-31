import { act, cleanup, renderHook } from '@testing-library/react';
import { answerConsent } from '@/lib/analytics/consentStore';
import { forgetConsent, storeConsent } from '@/test/consent';
import { rememberRole, useRememberedRole } from './rememberedRole';

afterEach(() => {
  cleanup(); // Still mounted, it would read the old answer back in.
  rememberRole(null);
  localStorage.clear();
  forgetConsent();
});

const stored = () => localStorage.getItem('ef_role');

it('is kept on the device only while the answer is yes', () => {
  const { result } = renderHook(useRememberedRole);
  act(() => rememberRole('mentor'));
  expect(result.current).toBe('mentor');
  expect(stored()).toBeNull();

  act(() => answerConsent('accept'));
  expect(stored()).toBe('mentor');
  act(() => answerConsent('decline'));
  expect(stored()).toBeNull();
  expect(result.current).toBe('mentor');
});

it('comes back on a later visit after a yes', () => {
  storeConsent('accept');
  localStorage.setItem('ef_role', 'mentor');
  expect(renderHook(useRememberedRole).result.current).toBe('mentor');
});

it('forgets a saved role when the yes was taken back in the app', () => {
  localStorage.setItem('ef_role', 'mentor');
  storeConsent('settings');
  renderHook(useRememberedRole);
  expect(stored()).toBeNull();
});

it('still remembers this visit when storage is blocked', () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('blocked');
  });
  const { result } = renderHook(useRememberedRole);
  act(() => answerConsent('accept'));
  act(() => rememberRole('mentor'));
  expect(result.current).toBe('mentor');
  vi.restoreAllMocks();
});
