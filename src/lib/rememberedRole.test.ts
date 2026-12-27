import { act, cleanup, renderHook } from '@testing-library/react';
import { answerConsent, resetConsentForTests } from '@/lib/analytics/consentStore';
import { rememberRole, useRememberedRole } from './rememberedRole';

afterEach(() => {
  cleanup(); // Still mounted, it would read the old answer back in.
  rememberRole(null);
  localStorage.clear();
  document.cookie = 'ef_consent=; Max-Age=0; Path=/';
  resetConsentForTests();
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
  document.cookie = 'ef_consent=2026-11-22.1.1766800000000.accept; Path=/';
  localStorage.setItem('ef_role', 'mentor');
  expect(renderHook(useRememberedRole).result.current).toBe('mentor');
});

it('forgets a saved role when the yes was taken back in the app', () => {
  localStorage.setItem('ef_role', 'mentor');
  document.cookie = 'ef_consent=2026-11-22.0.1766800000000.settings; Path=/';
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
