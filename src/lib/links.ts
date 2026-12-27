import { appUrl } from '@/lib/config/publicEnv';

/** Every address a page links to. No component types a URL of its own. */
export const ROLES = ['mentee', 'mentor', 'partner'] as const;
export type Role = (typeof ROLES)[number];
/** Partners have no account: they write to us instead. */
export type SignupRole = Exclude<Role, 'partner'>;
export type PageKey = 'home' | Role;

const PATHS: Record<PageKey, string> = {
  home: '/',
  mentee: '/mentees',
  mentor: '/mentors',
  partner: '/partners',
};

export const pagePath = (page: PageKey): string => PATHS[page];
export const signup = (role: SignupRole): string => `${appUrl()}/signup?role=${role}`;
export const login = (): string => `${appUrl()}/login`;
export const partnerForm = (): string => `${PATHS.partner}#form`;

/** Only Mentees and Mentors have questions of their own. */
export const faq = (from: PageKey): string =>
  from === 'mentee' || from === 'mentor' ? '#faq' : `${PATHS.mentee}#faq`;

export const SUPPORT_EMAIL = 'support@edufurther.org';
export const support = (): string => `mailto:${SUPPORT_EMAIL}`;

export const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/edufurther' },
  { label: 'X', href: 'https://x.com/EduFurther' },
] as const;

// Absolute, as the app links to them. This site has to serve both pages before
// the domain moves here (PR L9).
export const LEGAL = [
  { label: 'Privacy Policy', href: 'https://edufurther.org/privacy' },
  { label: 'Terms of Service', href: 'https://edufurther.org/terms' },
] as const;
