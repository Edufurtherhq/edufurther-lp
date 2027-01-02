import type { IconName } from '@/components/atoms/Icon/iconNames';
import type { SearchFormProps } from '@/components/organisms/SearchForm/SearchForm';
import type { StatItem } from '@/components/organisms/StatGrid/StatGrid';
import { STATS } from './stats';

export const MENTEE_SEARCH: SearchFormProps = {
  label: 'School, program or topic',
  placeholder: 'School, program or topic',
  countryLabel: 'Country',
  anyCountry: 'Any country',
  cta: 'Find a mentor',
};

export const MENTEE_STATS: readonly StatItem[] = [
  STATS.minutes,
  STATS.mentees,
  STATS.rating,
  STATS.sessions,
];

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
  { handle: 'semiat-yusuff', name: 'Semiat Yusuff', initials: 'SY' },
  { handle: 'chideraa-nwachukwu', name: 'Chideraa Nwachukwu', initials: 'CN' },
] as const;
/** The app searches names, schools, programs and countries, and this finds those three first. */
export const DEMO_SEARCH = 'PhD';

type IconRow = { icon: IconName; [words: string]: string };

/**
 * Where students look now. From tablets down the short name is shown. Each needs its own rule in
 * CompareTable.module.css, for phones.
 */
export const COMPARED_WITH = [
  { key: 'google', name: 'Google', short: 'Google', icon: 'search' },
  { key: 'groups', name: 'WhatsApp / Telegram', short: 'Groups', icon: 'groups' },
] as const;

/** The same five moments, three ways. `us` is the last column. */
export const COMPARED = [
  {
    icon: 'help',
    when: 'When you’re confused',
    google: 'More links to read.',
    groups: 'More opinions to consider.',
    us: 'Someone to help you figure it out.',
  },
  {
    icon: 'forum',
    when: 'When you need advice',
    google: 'Search for someone else’s answer.',
    groups: 'Hope someone has been through it.',
    us: 'Talk to someone who has.',
  },
  {
    icon: 'edit_note',
    when: 'When your SOP needs work',
    google: 'Find another template.',
    groups: 'Ask the group to review it.',
    us: 'Get feedback from a mentor.',
  },
  {
    icon: 'school',
    when: 'When choosing a university',
    google: 'Compare endless search results.',
    groups: 'Collect recommendations.',
    us: 'Learn from someone familiar with the journey.',
  },
  {
    icon: 'explore',
    when: 'When you need direction',
    google: 'Figure out what applies to you.',
    groups: 'Piece together different opinions.',
    us: 'Get guidance around your next step.',
  },
] as const satisfies readonly IconRow[];

/** A search with no end to it. The counts are drawn, not real. */
export const SEARCHING = {
  tabs: [
    'Fully funded masters 2027',
    'SOP examples that got in',
    'Is a 3.5 CGPA good enough?',
    'GRE waiver programs list',
    'Chevening vs Commonwealth',
    'Cold email a professor template',
    'Proof of funds for Canada',
    'IELTS 7.0 or 7.5?',
    'PhD without a masters?',
    'Deadline extended?',
  ],
  query: 'best countries for a master’s',
  questions: [
    { asks: 'Am I applying to the right schools?', found: '2.4M results' },
    { asks: 'Is my application actually strong enough?', found: '986K results' },
    { asks: 'Where do I find scholarships I qualify for?', found: '1.1M results' },
    { asks: 'What am I missing?', found: '3.7M results' },
    {
      asks: 'Who can I ask without feeling like I’m asking too many questions?',
      found: '12K results',
    },
  ],
} as const;

/** What Goodness is shown in the drawn session: the first thing in the row above it. */
export const DEMO_DRAFT = 'SOP_draft_v7.docx';

/** What a mentee can bring to a session, and the help it needs. */
export const BRINGS = [
  {
    icon: 'description',
    kind: 'doc',
    name: DEMO_DRAFT,
    help: 'Personal statement review',
  },
  { icon: 'picture_as_pdf', kind: 'pdf', name: 'CV_final_FINAL.pdf', help: 'CV review' },
  {
    icon: 'table_chart',
    kind: 'sheet',
    name: 'Scholarships_to_apply.xlsx',
    help: 'Scholarships and funding',
  },
  { icon: 'route', kind: 'doc', name: 'Which programs fit me?', help: 'Application strategy' },
  { icon: 'edit_note', kind: 'essay', name: 'Essay prompts.pdf', help: 'Application essays' },
  { icon: 'swap_horiz', kind: 'switch', name: 'Switching fields?', help: 'Career transition' },
  { icon: 'schedule', kind: 'sheet', name: 'Study plan', help: 'Time management' },
] as const satisfies readonly IconRow[];

/** Also a real mentor, in the drawn session: only their photo is live. */
export const DEMO_REVIEWER = {
  handle: 'goodness-ajamu',
  initials: 'GA',
  firstName: 'Goodness',
} as const;
export const DEMO_ADVICE = [
  'Open with your story, not a cliché. The power cuts are your why.',
  'Say what you found. One number beats “worked on a project”.',
] as const;
export const DEMO_PLAN = [
  { task: 'Shortlist 6 programs that fit your goals', by: 'Tue' },
  { task: 'Rewrite your SOP opening around your why', by: 'Wed' },
  { task: 'Ask 2 lecturers for recommendation letters', by: 'Fri' },
  { task: 'Apply for Mastercard Foundation scholarship', by: 'Week 4' },
] as const;
