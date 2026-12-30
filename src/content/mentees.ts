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
 * Real mentors, in the drawn app as the design has them (owner, 26 Dec 2026). Only who they
 * are is kept here. Their photo, study, school and rating are live, and left out for one who
 * is not listed.
 */
export const DEMO_GUIDE = {
  handle: 'bukola-ogunyemi',
  name: 'Bukola Ogunyemi',
  initials: 'BO',
  firstName: 'Bukola',
  says: 'You can go from BSc straight to a PhD. Let’s map out your research proposal.',
} as const;
export const DEMO_MENTORS = [
  DEMO_GUIDE,
  { handle: 'chideraa-nwachukwu', name: 'Chideraa Nwachukwu', initials: 'CN' },
  { handle: 'joan-francis', name: 'Joan Francis', initials: 'JF' },
] as const;
