import type { Role } from '@/lib/links';

/** What a page says until it is built: something to do now, never a dead end. */
export const SOON: Record<Role, { lead: string; action: string }> = {
  mentee: {
    lead: 'We’re still putting this page together. The mentors are ready now: find one who has done what you want to do, and book a free first session.',
    action: 'Browse mentors',
  },
  mentor: {
    lead: 'We’re still putting this page together. You don’t have to wait for it: create your account and apply today.',
    action: 'Apply to mentor',
  },
  partner: {
    lead: 'We’re still putting this page together. Tell us about your organisation and what you’d like to share with students, and we’ll write back.',
    action: 'Email us',
  },
};
