import type { SearchFormProps } from '@/components/organisms/SearchForm/SearchForm';
import type { StatItem } from '@/components/organisms/StatGrid/StatGrid';
import type { IconName } from '@/components/atoms/Icon/iconNames';
import type { Role } from '@/lib/links';

/** What each way in is called, on every button that leads there. */
export const WAY_IN = {
  mentee: 'Find a mentor',
  mentor: 'Become a mentor',
  partner: 'Partner with us',
} as const satisfies Record<Role, string>;

export type Door = {
  to: Role;
  tone: 'blue' | 'mint' | 'outline';
  icon: IconName;
  who: string;
  title: string;
  body: string;
  checks: readonly string[];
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
  },
  {
    to: 'mentor',
    tone: 'mint',
    icon: 'volunteer_activism',
    who: 'For mentors',
    title: 'Be the person you wish you had.',
    body: 'Share what you learned, on your own schedule. Build a public profile with real reviews from mentees.',
    checks: ['Set your own hours', 'Built-in tools and video'],
  },
  {
    to: 'partner',
    tone: 'outline',
    icon: 'handshake',
    who: 'For partners',
    title: 'Reach students with ambition and potential.',
    body: 'Universities, scholarship bodies and education organisations: share your programmes with students ready for their next step.',
    checks: ['Programmes and scholarships', 'Events and campus mentors'],
  },
];

/** Each id is also the address of its chapter, such as /#noise. */
export const STORY = [
  {
    id: 'question',
    name: 'The question',
    title: 'It starts with a question.',
    body: 'A dream school, a late-night search and no idea where to begin. For many students, this is where the journey starts.',
  },
  {
    id: 'noise',
    name: 'The noise',
    title: 'Then the noise begins.',
    body: 'Forty-seven tabs, three WhatsApp groups and advice that contradicts itself. More information, less clarity.',
  },
  {
    id: 'conversation',
    name: 'The conversation',
    title: 'Until you talk to someone who’s been there.',
    body: 'A free intro call with someone who’s navigated a similar journey. Talk through your questions, learn from their experience and get a clearer picture of what lies ahead.',
  },
  {
    id: 'plan',
    name: 'The plan',
    title: 'You leave with a plan.',
    body: 'Leave with more than advice. Get a clearer direction, practical next steps and guidance shaped around what you’re trying to achieve.',
  },
  {
    id: 'full-circle',
    name: 'Full circle',
    title: 'And one day, you’re the one answering.',
    body: 'Many of our mentors were once the student asking. That’s how EduFurther keeps growing: people paying it forward.',
  },
] as const;

const MEMBERS = { key: 'communityMembers', label: 'community members' } as const;
const RATING = { key: 'averageRating', label: 'average mentor rating' } as const;

export const HOME_STATS: readonly StatItem[] = [
  MEMBERS,
  { key: 'mentoringMinutes', label: 'mentoring minutes' },
  { key: 'sessionsHeld', label: 'sessions held' },
  RATING,
];
/** The two beside the faces in the hero. */
export const HERO_STATS = { members: MEMBERS, rating: RATING };

export const HOME_SEARCH: SearchFormProps = {
  label: 'School, programme or topic',
  placeholder: 'Search by school, programme or area of guidance',
  countryLabel: 'Preferred study destination',
  cta: 'Find your mentor',
};
