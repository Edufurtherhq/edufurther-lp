'use client';

import { CONSENT_COPY } from '@/content/consent';
import { askConsentAgain } from '@/lib/analytics/consentStore';

/** A visitor has no Settings page, so this is where a yes is taken back. */
export function CookieChoices({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={askConsentAgain}>
      {CONSENT_COPY.change}
    </button>
  );
}
