import { act, renderHook } from '@testing-library/react';
import { answerConsent, resetConsentForTests } from '@/lib/analytics/consentStore';
import { rememberRole, useRememberedRole } from './rememberedRole';

afterEach(() => {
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

it('comes back on a later visit after a yes, and never after a no', () => {
  localStorage.setItem('ef_role', 'mentor');
  expect(renderHook(useRememberedRole).result.current).toBe('mentee');
  act(() => answerConsent('accept'));
  expect(renderHook(useRememberedRole).result.current).toBe('mentor');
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
