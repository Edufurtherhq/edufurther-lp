import type { IconName } from '@/components/atoms/Icon/iconNames';
import type { StatItem } from '@/components/organisms/StatGrid/StatGrid';
import { STATS } from './stats';

/** What applying costs, under the buttons that start it. The app's form has four steps. */
export const APPLY = 'Apply to mentor';
export const FREE_TO_JOIN = 'Free to join. Four short steps to apply.';

/** Each number, and what it counts. */
export const MENTOR_STATS: readonly StatItem[] = [
  { ...STATS.minutes, source: 'Shared by mentors with mentees across the world' },
  { ...STATS.sessions, source: 'One-on-one calls, from first questions to final drafts' },
  { ...STATS.mentees, source: 'Students who’ve had at least one session with a mentor' },
  { ...STATS.rating, source: 'From mentee reviews written after their sessions' },
];

/**
 * What the app tells a mentor, in its own words (its push messages, 31 Dec 2026). The people
 * are invented; the mentor it is drawn around is real, so nothing here praises them.
 */
export const FEED = {
  request: {
    icon: 'event_available',
    title: 'New booking request',
    when: 'just now',
    who: 'Zainab O.',
    says: 'wants to book a session with you',
    topic: 'Document preparation',
    action: 'Accept',
  },
  soon: {
    icon: 'videocam',
    title: 'Session starting soon',
    when: 'in 5 min',
    who: 'Tunde A.',
    says: 'is your next call',
    note: 'Program shortlist · 30 min',
    action: 'Join',
  },
  booked: {
    icon: 'calendar_month',
    title: 'New booking',
    when: '2h ago',
    who: 'Efe N.',
    says: 'booked a session with you',
    note: 'Mock visa interview · 45 min',
  },
  message: {
    icon: 'chat',
    title: 'New message',
    when: 'today',
    who: 'Zainab O.',
    says: 'sent you a message',
    note: 'I’ve added my second draft.',
    action: 'Reply',
  },
} as const satisfies Record<string, { icon: IconName; [words: string]: string }>;
/** Over a real review of that mentor, when we have one. */
export const FEED_REVIEW = 'New review';

/** Who we look for. */
export const FIT = [
  {
    icon: 'flight_takeoff',
    title: 'You’ve studied outside your home country.',
    body: 'You’re currently studying or have completed your studies at an international institution.',
  },
  {
    icon: 'workspace_premium',
    title: 'You’ve secured a scholarship.',
    body: 'You’ve experienced scholarship applications, funding processes or fully funded opportunities.',
  },
  {
    icon: 'task_alt',
    title: 'You’ve been through the application process.',
    body: 'You understand university applications, SOPs, personal statements, admissions or interviews.',
  },
  {
    icon: 'volunteer_activism',
    title: 'You’re willing to share what you know.',
    body: 'You enjoy helping others, answering questions and making complicated processes easier to understand.',
  },
] as const satisfies readonly { icon: IconName; title: string; body: string }[];

/**
 * Their own words, from the site before this one (owner, 30 Dec 2026: all three, and no more
 * than three). Only our name is respelled, and the second is its last two sentences, so the
 * three are of a length. The handle finds their photo, if they are listed.
 */
export const MENTOR_QUOTES = [
  {
    handle: 'shakirat-iyanda',
    name: 'Shakirat Iyanda',
    initials: 'SI',
    from: 'Ph.D, University of Vermont',
    quote:
      'I actually think EduFurther is an incredible platform. One of the most rewarding parts of being a mentor is watching students recognize their own strengths through their graduate school application process.',
  },
  {
    handle: 'adekusibe-olaide',
    name: 'Adekusibe Olaide',
    initials: 'AO',
    from: 'Ph.D, Tulane University',
    quote:
      'The platform has helped me to relate with people from different backgrounds. It is beneficial because it is not limited to few people but open to many who are willing to get helpful information.',
  },
  {
    handle: 'gbenga-elufisan',
    name: 'Gbenga Elufisan',
    initials: 'GE',
    from: 'Ph.D, Mississippi State University',
    quote:
      'Helping people find pathways to personal/career development is of utmost importance to me, and EduFurther platform has provided the opportunity for me to guide students aspiring to get fully-funded programs abroad in the strategy for school selection, identification of funding opportunities, and application processes.',
  },
] as const;

/** What someone could be looking for right now. The first comes round again. */
export const LOOKING_FOR = [
  'MSc Data Science · University of Bristol',
  'Mastercard Foundation Scholarship',
  'PhD Microbiology · Universiti Malaya',
  'MSc Physics · Erciyes University',
] as const;
