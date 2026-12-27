/**
 * The app's approved words (edufurther-app src/lib/copy/consent.ts). A change in
 * meaning needs a new CONSENT_VERSION in both.
 */
export const CONSENT_COPY = {
  short: 'Can we use analytics cookies to improve EduFurther?',
  more: 'Learn more',
  less: 'Show less',
  close: 'Close, essential only',
  body: 'If you allow analytics cookies, we can see where people get stuck, for example while setting up a profile or booking a session. We may keep a replay of clicks and scrolling to understand how people use EduFurther, with the words on screen and anything you type hidden. If you choose essential only, we only count visits and steps anonymously, without cookies.',
  privacy: 'Privacy policy',
  accept: 'Allow analytics',
  decline: 'Essential only',
  /** In the footer. */
  change: 'Cookie choices',
} as const;
