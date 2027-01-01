import type { IconName } from '@/components/atoms/Icon/iconNames';
import type { StatItem } from '@/components/organisms/StatGrid/StatGrid';
import { STATS } from './stats';

/** What applying costs, under the buttons that start it. The app's form has four steps. */
export const APPLY = 'Apply to mentor';
export const FREE_TO_JOIN = 'Free to join. Four short steps to apply.';
/** Where the hero's second link leads. */
export const HOW_ID = 'm-how';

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
 * three are of a length. The handle is the platform's and finds their photo. Names stay as they
 * were published with the quote, which can differ from it (owner, 31 Dec 2026).
 */
export const MENTOR_QUOTES = [
  {
    handle: 'shakira-iyanda',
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

/** The messages someone gets who has already been through it. All made up. */
export const CHATS = [
  {
    from: 'Adaeze',
    at: '9:14',
    says: 'Hi! Sorry to bother you. How did you get the scholarship?',
    unread: 3,
  },
  {
    from: '+234 803 *** ****',
    at: '9:41',
    says: 'Got your number from your cousin. Quick question about Bristol…',
    unread: 4,
  },
  { from: 'Tolu', at: '11:02', says: 'Please can you look at my SOP? Just quickly', unread: 5 },
  {
    from: 'Kemi',
    at: '13:27',
    says: 'Did you use an agent for your visa or do it yourself?',
    unread: 6,
  },
  { from: 'Femi', at: '18:50', says: 'Which schools should I apply to with a 2:1?', unread: 5 },
  {
    from: 'Mariam',
    at: '23:58',
    says: 'Are you free for a quick call today? It won’t take long',
    unread: 8,
  },
] as const;

/** What mentoring gives back. */
export const BENEFITS = {
  credibility: {
    label: 'Credibility',
    title: 'A profile that reflects your impact.',
    body: 'Build a public mentoring profile with genuine mentee reviews and a record of the people you’ve helped along the way. Let your contributions speak for themselves.',
  },
  community: {
    label: 'Community',
    title: 'Good people. Shared experiences.',
    body: 'Join people who understand the journey and share your passion for helping others.',
  },
  impact: {
    label: 'Impact',
    title: 'See the difference you make.',
    body: 'Receive meaningful feedback and see how your guidance helps students move forward.',
  },
  growth: {
    label: 'Growth',
    title: 'Skills that outlast the session.',
    body: 'Mentoring isn’t only about giving. Develop your communication, leadership and feedback skills along the way.',
  },
  paid: {
    title: 'More opportunities are on the way.',
    body: 'We’re working on ways for mentors to earn from their expertise through paid mentoring opportunities. For now, keep sharing what you know and making a difference.',
  },
} as const;

/** Between what mentees wrote. No numbers: beside real reviews they would pass for real ones. */
export const MILESTONES = [
  { icon: 'trending_up', says: 'More mentees this month' },
  { icon: 'task_alt', says: 'Another session completed' },
] as const satisfies readonly { icon: IconName; says: string }[];
/** In place of a review, when none can be read. */
export const MORE_MILESTONES = [
  { icon: 'event_available', says: 'New booking request' },
  { icon: 'schedule', says: 'More mentoring time this month' },
] as const satisfies readonly { icon: IconName; says: string }[];

export const SKILLS = [
  { icon: 'record_voice_over', name: 'Coaching', tone: 'dark' },
  { icon: 'rate_review', name: 'Giving feedback', tone: 'blue' },
  { icon: 'diversity_3', name: 'Leadership', tone: 'bright' },
  { icon: 'forum', name: 'Clear communication', tone: 'white' },
] as const;

/** A session a mentor could one day charge for. No price anywhere until there is one (PRD). */
export const PAID_EXAMPLE = { name: 'SOP review', what: '2 sessions × 45 minutes' } as const;

export const MENTOR_STEPS_TITLE = 'From “I could help” to your first call.';

export const MENTOR_STEPS = {
  apply: {
    icon: 'edit_note',
    title: 'Apply',
    body: 'Tell us where you study or studied, what you studied and the areas where you can offer guidance.',
  },
  review: {
    icon: 'fact_check',
    title: 'Get reviewed',
    body: 'Our team reviews your application, typically within 48 hours, to make sure you’re a good fit for the EduFurther mentor community.',
  },
  hours: {
    icon: 'calendar_month',
    title: 'Set your availability',
    body: 'Choose when you’re available to mentor. Open the slots that work for you and manage your schedule as things change.',
  },
  meet: {
    icon: 'waving_hand',
    title: 'Meet your first mentee',
    body: 'Once your profile is live, students can discover you, request a session and start learning from your experience.',
  },
} as const satisfies Record<string, { icon: IconName; title: string; body: string }>;

/**
 * What the app gives a mentor. A page of links for their bios was drawn too: it comes when the
 * app has one (PRD, open question 6).
 */
export const TOOLKIT = {
  workspace: {
    name: 'Your workspace',
    title: 'Your entire mentoring world, at a glance.',
    body: 'See your upcoming sessions, booking requests, mentee activity and mentoring progress without having to piece things together across different platforms.',
  },
  bookings: {
    name: 'Bookings and sessions',
    title: 'Manage your mentoring sessions on your terms.',
    body: 'Receive booking requests, review the details and accept or decline based on your availability. Create different sessions to offer the kind of support that works best for you.',
  },
  calendar: {
    name: 'Your calendar. Your rules.',
    title: 'Make time for mentoring without losing control of your schedule.',
    body: 'Connect your calendar, set your available hours and block out dates when you’re unavailable. Keep your availability up to date so mentees can book sessions that actually work for you.',
  },
  messages: {
    name: 'Messaging',
    title: 'Stay connected with your mentees.',
    body: 'Use built-in messaging to communicate with mentees, exchange information, clarify session details and keep important conversations in one place.',
  },
  video: {
    name: 'Video sessions',
    title: 'Meet, mentor and keep track.',
    body: 'Meet your mentees through built-in video sessions and automatically keep track of attendance. Spend less time coordinating calls and more time having meaningful conversations.',
  },
} as const satisfies Record<string, { name: string; title: string; body: string }>;
