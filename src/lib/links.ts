import { appUrl } from '@/lib/config/env';

/** Every address a page links to. No component types a URL of its own; the legal pages' text does. */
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
export const mentorProfile = (handle: string): string =>
  `${appUrl()}/mentors/${encodeURIComponent(handle)}`;
/** The app's list of mentors, already searched. Country is a two-letter code. */
export function explore({ q, country }: { q?: string; country?: string } = {}): string {
  const url = new URL('/explore', appUrl());
  if (q?.trim()) url.searchParams.set('q', q.trim());
  if (country) url.searchParams.set('country', country);
  return url.href;
}
/** What a partner can do at each stage, on the Partners page. */
export const JOURNEY_ID = 'journey';
/** Where every "Partner with us" leads, on the Partners page. */
export const PARTNER_FORM_ID = 'form';
export const partnerForm = (): string => `${PATHS.partner}#${PARTNER_FORM_ID}`;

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
export const PARTNERSHIP_EMAIL = 'partnership@edufurther.org';
export type EmailDraft = { subject: string; body: string };
/** Opens an email to us, already started. The reader sees it, and can change all of it. */
export const support = ({ subject, body }: EmailDraft, address = SUPPORT_EMAIL): string =>
  // Not URLSearchParams: mail apps show its "+" for a space. Lines end the way email's do.
  `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    body.replace(/\n/g, '\r\n'),
  )}`;

/**
 * Help anyone can read signed out. The app's own Help centre is for members, so these open the
 * ProductLift portal until there are public help pages here (owner, 19 Dec 2026).
 */
const HELP_PORTAL = 'https://edufurther.productlift.dev';
export const HELP = [
  { label: 'Help desk', href: `${HELP_PORTAL}/t/knowledge-base` },
  { label: 'Community guidelines', href: `${HELP_PORTAL}/p/community-guidelines-X4vAou` },
  { label: 'Who can mentor', href: `${HELP_PORTAL}/p/who-can-mentor-on-edufurther-Fux7Pn` },
] as const;

/** The Scholarship Finder's own address. */
export const SCHOLARSHIP_FINDER = 'https://scholarships.edufurther.org';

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
