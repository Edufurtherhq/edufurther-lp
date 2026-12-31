import type { IconName } from '@/components/atoms/Icon/iconNames';

const NO_ACCOUNT = 'No account needed';
const REPLY = 'The partnerships team replies by email.';
/** Who answers, and what it takes, under the button in the opening. */
export const BEFORE_YOU_WRITE = `${NO_ACCOUNT}. ${REPLY}`;
export const SEND_A_REQUEST = 'Send a request';

/** A scene, not real people: what they want to study, and how far along they are. */
export const STUDENTS = [
  { initials: 'AO', who: 'Amaka · Lagos', study: 'MSc, Data Science', stage: 'Applying' },
  { initials: 'TB', who: 'Tunde · Ibadan', study: 'MPH, Public Health', stage: 'Shortlisting' },
  { initials: 'ZM', who: 'Zainab · Kano', study: 'MEng, Civil Engineering', stage: 'Exploring' },
  { initials: 'KA', who: 'Kofi · Accra', study: 'PhD, Chemistry', stage: 'Applying' },
] as const;

/** What a partner brings them. */
export const OPPORTUNITY = {
  label: 'Your opportunity',
  name: 'Graduate Scholarship 2027',
  facts: [
    { icon: 'school', says: 'Master’s' },
    { icon: 'science', says: 'STEM' },
    { icon: 'event', says: 'Closes 15 Mar' },
  ],
} as const satisfies { label: string; name: string; facts: { icon: IconName; says: string }[] };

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
