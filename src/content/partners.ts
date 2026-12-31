import type { IconName } from '@/components/atoms/Icon/iconNames';

const NO_ACCOUNT = 'No account needed';
const REPLY = 'The partnerships team replies by email.';
/** Who answers, and what it takes, under the button in the opening. */
export const BEFORE_YOU_WRITE = `${NO_ACCOUNT}. ${REPLY}`;
export const SEND_A_REQUEST = 'Send a request';

/** Where each student is on the way, and what a partner can do for them there. */
export const JOURNEY = {
  exploring: {
    name: 'Exploring',
    says: 'Browsing countries, courses, costs and funding. Often alone, often late at night.',
    icon: 'travel_explore',
    offer:
      'Show up where they search. Feature your scholarships in the free tools students use to plan.',
  },
  shortlisting: {
    name: 'Shortlisting',
    says: 'Narrowing down schools with a mentor and asking, “Is this the right place for me?”',
    icon: 'fact_check',
    offer:
      'Answer that question yourself. Host an info session or Q&A for students weighing their options.',
  },
  applying: {
    name: 'Applying',
    says: 'Drafting SOPs, chasing references and racing deadlines.',
    icon: 'edit_document',
    offer:
      'Help applications arrive complete. Share requirements and deadlines while mentors help students prepare.',
  },
  leaving: {
    name: 'Getting ready to go',
    says: 'Admitted, excited and full of practical questions.',
    icon: 'flight_takeoff',
    offer:
      'Make the move easier. Connect them with your current students as mentors before they arrive.',
  },
} as const satisfies Record<string, { name: string; says: string; icon: IconName; offer: string }>;

/** A scene, not real people: what they want to study, and how far along they are. */
export const STUDENTS = [
  {
    initials: 'AO',
    who: 'Amaka · Lagos',
    study: 'MSc, Data Science',
    stage: JOURNEY.applying.name,
  },
  {
    initials: 'TB',
    who: 'Tunde · Ibadan',
    study: 'MPH, Public Health',
    stage: JOURNEY.shortlisting.name,
  },
  {
    initials: 'ZM',
    who: 'Zainab · Kano',
    study: 'MEng, Civil Engineering',
    stage: JOURNEY.exploring.name,
  },
  { initials: 'KA', who: 'Kofi · Accra', study: 'PhD, Chemistry', stage: JOURNEY.applying.name },
] as const;

const DEGREE = 'Master’s';
const DEADLINE = new Date('2027-03-15');
const deadline = (locale: string, month: 'short' | 'long', year?: 'numeric') =>
  DEADLINE.toLocaleDateString(locale, { day: 'numeric', month, year, timeZone: 'UTC' });

/** What a partner brings them. */
export const OPPORTUNITY = {
  label: 'Your opportunity',
  name: 'Graduate Scholarship 2027',
  facts: [
    { icon: 'school', says: DEGREE },
    { icon: 'science', says: 'STEM' },
    { icon: 'event', says: `Closes ${deadline('en-GB', 'short')}` },
  ],
} as const satisfies { label: string; name: string; facts: { icon: IconName; says: string }[] };

/** The scholarship as the Scholarship Finder shows one. */
export const LISTED = {
  title: 'Your scholarship matches',
  status: 'Open',
  by: 'Your university',
  facts: [
    ['Funding type', 'Fully funded'],
    ['Degree', DEGREE],
    ['Deadline', `By ${deadline('en-US', 'long', 'numeric')}`],
  ],
  more: 'View details',
} as const;
export const INFO_SESSION = {
  label: 'Live info session',
  where: 'Online',
  day: '06',
  month: 'Feb',
  title: 'Graduate programs Q&A',
  by: 'Hosted by your admissions team · 6:00 PM WAT',
  who: 'Students weighing their options',
} as const;
export const REQUIREMENTS = {
  label: 'What we ask for',
  items: [
    { name: 'Transcripts', done: true },
    { name: 'A statement of purpose', done: true },
    { name: 'Two reference letters', done: false },
  ],
  mentor: 'Your SOP is ready. Let’s sort out your references next.',
} as const;
export const STUDENT_MENTOR = {
  initials: 'NE',
  name: 'Student mentor',
  study: '2nd year, at your university',
  topics: ['Housing', 'Funding', 'Campus life', 'Visas'],
  says: 'Message me before you fly. I’ll tell you everything I wish I’d known.',
  action: 'Book a session',
} as const;

/** How students hear of things now. */
export const NOISE = [
  'Google search · page 4',
  'Forwarded many times',
  'Deadline passed',
  'Is this legit?',
  'Closed last week',
] as const;

export type Way = {
  tone: 'blue' | 'mint' | 'navy';
  icon: IconName;
  title: string;
  body: string;
  tags: readonly string[];
};
export const WAYS: readonly Way[] = [
  {
    tone: 'blue',
    icon: 'campaign',
    title: 'Share your opportunities',
    body: 'List programs, scholarships and funding where students are already searching and planning.',
    tags: ['Programs', 'Scholarships', 'Funding'],
  },
  {
    tone: 'mint',
    icon: 'co_present',
    title: 'Host sessions and events',
    body: 'Run info sessions, Q&As and webinars for students who are actively preparing to apply.',
    tags: ['Info sessions', 'Q&As', 'Webinars'],
  },
  {
    tone: 'navy',
    icon: 'diversity_3',
    title: 'Bring mentors from your campus',
    body: 'Your students and alumni mentor applicants, and help the right people find their way to you.',
    tags: ['Students', 'Alumni', 'Ambassadors'],
  },
];
export const ANOTHER_WAY = {
  title: 'Have something else in mind?',
  body: 'Tell us what you’re working on and we’ll explore it together.',
  action: 'Start a conversation',
} as const;

export const PARTNER_STEPS = [
  {
    icon: 'edit_note',
    title: 'Tell us about you',
    body: 'Send a short request. It takes a few minutes and no account is needed.',
  },
  {
    icon: 'mail',
    title: 'We get in touch',
    body: 'The partnerships team replies by email to set up a conversation.',
  },
  {
    icon: 'handshake',
    title: 'Shape it together',
    body: 'We agree on the audience, format and timing that fit what you’re trying to achieve.',
  },
  {
    icon: 'rocket_launch',
    title: 'Go live',
    body: 'Your opportunity reaches students preparing for their next step.',
  },
] as const satisfies readonly { icon: IconName; title: string; body: string }[];

/** Beside the form. */
export const TELL_US = `Tell us who you are and what you have in mind. ${REPLY}`;
export const ASSURANCES = [NO_ACCOUNT, 'Takes a few minutes', 'A real person replies'];
/** In place of the form while it is off. */
export const WRITE_TO_US = {
  body: 'Tell us about your organization and share how you’d like to collaborate or partner with us.',
  action: 'Email us',
} as const;
