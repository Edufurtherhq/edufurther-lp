import { resetConsentForTests } from '@/lib/analytics/consentStore';

/** An answer already on the device: a yes from the banner here, or a no from the app's settings. */
export function storeConsent(answer: 'accept' | 'settings') {
  const granted = answer === 'accept' ? 1 : 0;
  document.cookie = `ef_consent=2026-11-22.${granted}.1766800000000.${answer}; Path=/`;
}

/** Nobody has answered, on a fresh page. */
export function forgetConsent() {
  document.cookie = 'ef_consent=; Max-Age=0; Path=/';
  resetConsentForTests();
}
