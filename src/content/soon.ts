import type { Role } from '@/lib/links';

/** The pages still to come. */
export type SoonPage = Exclude<Role, 'mentee'>;

/** What a page says until it is built: something to do now, never a dead end. */
export const SOON: Record<SoonPage, { lead: string; action: string }> = {
  mentor: {
    lead: 'We’re still putting this page together. You don’t have to wait for it: create your account and apply today.',
    action: 'Apply to mentor',
  },
  partner: {
    lead: 'We’re still putting this page together. Tell us about your organisation and share how you’d like to collaborate or partner with us.',
    action: 'Email us',
  },
};
