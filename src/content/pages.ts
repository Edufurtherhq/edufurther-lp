import type { PageKey } from '@/lib/links';

type PageCopy = { title: string; description: string };

/** What search results and shared links say about each page. */
export const PAGES: Record<PageKey, PageCopy> = {
  home: {
    title: 'EduFurther: grad school mentorship from people who’ve made it there',
    description:
      'Talk one to one with someone who has already got into the school or scholarship you want. Your first session is free.',
  },
  mentee: {
    title: 'Find a grad school mentor',
    description:
      'Get help with school choice, scholarships, SOPs, interviews and visas from someone who has done it. Your first session is free.',
  },
  mentor: {
    title: 'Become a grad school mentor',
    description:
      'Help someone follow the path you took. Choose the times you’re free, and mentees book from those.',
  },
  partner: {
    title: 'Partner with EduFurther',
    description:
      'Universities, scholarship bodies and education organisations: share your programmes with students ready for their next step.',
  },
};
