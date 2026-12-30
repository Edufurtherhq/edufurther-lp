import { PRIVACY, TERMS, type PageKey } from '@/lib/links';

export type PageCopy = {
  title: string;
  description: string;
  /** Still being built: a holding page stands in, kept out of search, and its FAQ link opens Home's. */
  soon?: boolean;
};

/** What search results and shared links say about each page. */
export const PAGES: Record<PageKey, PageCopy> = {
  home: {
    title: 'EduFurther: grad school mentorship from people who’ve made it there',
    description:
      'Talk one to one with someone who has already got into the school or scholarship you want. Your first session is free.',
  },
  mentee: {
    // The page is real, and stays out of search until its story sections and opening are in.
    soon: true,
    title: 'Find a grad school mentor',
    description:
      'Get help with school choice, scholarships, SOPs, interviews and visas from someone who has done it. Your first session is free.',
  },
  mentor: {
    soon: true,
    title: 'Become a grad school mentor',
    description:
      'Help someone follow the path you took. Choose the times you’re free, and mentees book from those.',
  },
  partner: {
    soon: true,
    title: 'Partner with EduFurther',
    description:
      'Universities, scholarship bodies and education organisations: share your programmes with students ready for their next step.',
  },
};

export type LegalKey = 'privacy' | 'terms';
export const LEGAL_PAGES: Record<LegalKey, PageCopy & { path: string }> = {
  privacy: {
    path: PRIVACY,
    title: 'Privacy Policy',
    description:
      'How Edufurther collects, uses and protects your personal data, and the rights you have over it.',
  },
  terms: {
    path: TERMS,
    title: 'Terms of Service',
    description:
      'The terms that apply when you use Edufurther’s website, mentorship platform and free tools.',
  },
};
