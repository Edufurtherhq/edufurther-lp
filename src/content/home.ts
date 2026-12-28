import type { SearchFormProps } from '@/components/organisms/SearchForm/SearchForm';
import type { StatItem } from '@/components/organisms/StatGrid/StatGrid';
import type { IconName } from '@/components/atoms/Icon/iconNames';
import type { Role } from '@/lib/links';

export type Door = {
  to: Role;
  tone: 'blue' | 'mint' | 'outline';
  icon: IconName;
  who: string;
  title: string;
  body: string;
  checks: readonly string[];
  cta: string;
};

export const DOORS: readonly Door[] = [
  {
    to: 'mentee',
    tone: 'blue',
    icon: 'school',
    who: 'For students',
    title: 'Start your journey with someone who gets it.',
    body: 'Get guidance on school choices, scholarships, SOPs, interviews and visas.',
    checks: ['Free first session'],
    cta: 'Find a mentor',
  },
  {
    to: 'mentor',
    tone: 'mint',
    icon: 'volunteer_activism',
    who: 'For mentors',
    title: 'Be the person you wish you had.',
    body: 'Share what you learned, on your own schedule. Build a public profile with real reviews from mentees.',
    checks: ['Set your own hours', 'Built-in tools and video'],
    cta: 'Become a mentor',
  },
  {
    to: 'partner',
    tone: 'outline',
    icon: 'handshake',
    who: 'For partners',
    title: 'Reach students with ambition and potential.',
    body: 'Universities, scholarship bodies and education organisations: share your programmes with students ready for their next step.',
    checks: ['Programmes and scholarships', 'Events and campus mentors'],
    cta: 'Partner with us',
  },
];

export const HOME_STATS: readonly StatItem[] = [
  { key: 'communityMembers', label: 'community members' },
  { key: 'mentoringMinutes', label: 'mentoring minutes' },
  { key: 'sessionsHeld', label: 'sessions held' },
  { key: 'averageRating', label: 'average mentor rating' },
];

export const HOME_SEARCH: SearchFormProps = {
  label: 'School, program or topic',
  placeholder: 'Search by school, programme or area of guidance',
  countryLabel: 'Preferred study destination',
  cta: 'Find your mentor',
};
