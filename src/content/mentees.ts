import type { IconName } from '@/components/atoms/Icon/iconNames';

export const MENTEE_STEPS_TITLE = 'From hello to a plan in four steps.';

export const MENTEE_STEPS = {
  signUp: {
    icon: 'person_add',
    title: 'Sign up for free',
    body: 'Create your account in under a minute. Your first session is on us.',
  },
  pick: {
    icon: 'search',
    title: 'Pick your person',
    body: 'Search by school, program or country. Read real reviews from mentees.',
  },
  book: {
    icon: 'calendar_month',
    title: 'Book a free first call',
    body: 'Choose a slot in your time zone. We’ll remind you before it starts.',
  },
  meet: {
    icon: 'videocam',
    title: 'Meet and get further',
    body: 'Bring your SOP or shortlist. Leave with feedback and next steps.',
  },
} as const satisfies Record<string, { icon: IconName; title: string; body: string }>;

/**
 * Real mentors, in the drawn app as the design has them (owner, 26 Dec 2026). Only their
 * photos are live: one who leaves keeps their initials here until this list is changed.
 */
export const DEMO_GUIDE = {
  handle: 'bukola-ogunyemi',
  firstName: 'Bukola',
  name: 'Bukola Ogunyemi',
  initials: 'BO',
  studies: 'PhD, Inorganic Chemistry · UT Knoxville',
  rating: 5,
  school: 'University of Tennessee, Knoxville',
  says: 'You can go from BSc straight to a PhD. Let’s map out your research proposal.',
} as const;
export const DEMO_MENTORS = [
  DEMO_GUIDE,
  {
    handle: 'chideraa-nwachukwu',
    name: 'Chideraa Nwachukwu',
    initials: 'CN',
    studies: 'Chemistry · University of Utah',
    rating: 4.7,
  },
  {
    handle: 'joan-francis',
    name: 'Joan Francis',
    initials: 'JF',
    studies: 'MSc, Data Science · Munster TU',
    rating: 4.8,
  },
] as const;
