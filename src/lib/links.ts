import { appUrl } from '@/lib/config/env';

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
/** Which page an address is, or undefined for one we don't have. */
export const pageAt = (path: string): PageKey | undefined =>
  (Object.keys(PATHS) as PageKey[]).find((page) => PATHS[page] === path);
export const signup = (role: SignupRole): string => `${appUrl()}/signup?role=${role}`;
export const login = (): string => `${appUrl()}/login`;
/** The app's Help centre is for members: anyone signed out logs in first, then lands on it. */
export const helpDesk = (): string => `${appUrl()}/help`;
export const mentorProfile = (handle: string): string =>
  `${appUrl()}/mentors/${encodeURIComponent(handle)}`;
/** The app's list of mentors, already searched. Country is a two-letter code. */
export function explore({ q, country }: { q?: string; country?: string } = {}): string {
  const url = new URL('/explore', appUrl());
  if (q?.trim()) url.searchParams.set('q', q.trim());
  if (country) url.searchParams.set('country', country);
  return url.href;
}
export const partnerForm = (): string => `${PATHS.partner}#form`;

/** Whose questions a page's FAQ link opens. Only Mentees and Mentors have their own. */
export const faqPage = (from: PageKey): Role => (from === 'mentor' ? 'mentor' : 'mentee');
export const faq = (from: PageKey): string =>
  faqPage(from) === from ? '#faq' : `${PATHS[faqPage(from)]}#faq`;

/**
 * An address that is not EduFurther's: it opens in a new tab. The app is ours, and stays in
 * this one (owner, 30 Dec 2026).
 */
export function isOutside(href: string): boolean {
  if (!/^https?:/i.test(href)) return false;
  const { hostname, origin } = new URL(href);
  const ours = hostname === 'edufurther.org' || hostname.endsWith('.edufurther.org');
  return !ours && origin !== appUrl();
}

export const SUPPORT_EMAIL = 'support@edufurther.org';
export const support = (): string => `mailto:${SUPPORT_EMAIL}`;

export const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/edufurther' },
  { label: 'X', href: 'https://x.com/EduFurther' },
] as const;

/** An address of this site: one of the four pages, or a legal one. */
export const isSitePath = (path: string): boolean =>
  pageAt(path) !== undefined || LEGAL.some(({ href }) => href === path);

/** The app links to both at edufurther.org, so these addresses never change. */
export const PRIVACY = '/privacy';
export const TERMS = '/terms';
export const LEGAL = [
  { label: 'Privacy Policy', href: PRIVACY },
  { label: 'Terms of Service', href: TERMS },
] as const;
