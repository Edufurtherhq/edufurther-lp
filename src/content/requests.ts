import type { Option } from '@/components/atoms/Input/Input';
import { EMAILS } from '@/content/emails';
import { PARTNERSHIP_EMAIL, SUPPORT_EMAIL, type EmailDraft } from '@/lib/links';
import { PARTNERSHIP_KINDS, type FieldName, type RequestKind } from '@/lib/siteRequests';

export type RequestField<Name extends string = string> = {
  name: Name;
  label: string;
  /** Says so beside its label. */
  optional?: boolean;
  type?: 'text' | 'email' | 'url';
  placeholder?: string;
  autoComplete?: string;
  /** Beside the one next to it, where there is room. */
  half?: boolean;
  /** More than one line to write on. */
  rows?: number;
  /** Pick one of these. None is picked already: that would answer for them. */
  options?: readonly Option[];
  /** Each a button in a row, not a line of its own. */
  pills?: boolean;
  /** About whoever sends it, so it stays for the next one. */
  stays?: boolean;
};

type RequestGroup<Name extends string> = {
  title?: string;
  note?: string;
  /** Together in a box, where any of them will do. */
  boxed?: boolean;
  /** Part of the group above: no line between them. */
  joined?: boolean;
  fields: readonly RequestField<Name>[];
};

type FormOf<K extends RequestKind> = {
  kind: K;
  /** Without one, the page it is part of has said it. */
  title?: string;
  lead?: string;
  groups: readonly RequestGroup<FieldName<K>>[];
  /** What we do with it, beside the button. */
  promise: string;
  send: string;
  /** Where to write when the form cannot be sent. */
  writeTo: { address: string; draft: EmailDraft };
  sent: { title: string; body: string; again?: string };
};
export type RequestForm = { [K in RequestKind]: FormOf<K> }[RequestKind];

/** Whoever sends a form, asked the same way on each. */
const YOUR_NAME = {
  label: 'Your name',
  placeholder: 'Your full name',
  autoComplete: 'name',
  half: true,
} as const;
const YOUR_EMAIL = {
  label: 'Your email address',
  type: 'email',
  placeholder: 'you@example.com',
  autoComplete: 'email',
  half: true,
} as const;

const WRITE_TO_SUPPORT = { address: SUPPORT_EMAIL, draft: EMAILS.mentor };

/** The words are the drawing's and the PRD's. */
export const NOMINATION: RequestForm = {
  kind: 'nomination',
  title: 'Nominate someone to become a mentor.',
  lead: 'Know someone with an international education experience worth sharing? Tell us a little about them.',
  groups: [
    {
      title: 'About you',
      fields: [
        { ...YOUR_NAME, name: 'nominator_name', stays: true },
        { ...YOUR_EMAIL, name: 'nominator_email', stays: true },
      ],
    },
    {
      title: 'About your nominee',
      fields: [{ name: 'nominee_name', label: 'Their name', placeholder: 'Nominee’s full name' }],
    },
    {
      title: 'How can we reach them?',
      note: 'Add at least one.',
      boxed: true,
      joined: true,
      fields: [
        {
          name: 'nominee_email',
          label: 'Their email address',
          type: 'email',
          placeholder: 'name@example.com',
          half: true,
        },
        {
          name: 'nominee_linkedin',
          label: 'Their LinkedIn profile',
          type: 'url',
          placeholder: 'linkedin.com/in/their-name',
          half: true,
        },
      ],
    },
    {
      joined: true,
      fields: [
        {
          name: 'nominee_school',
          label: 'Where did they study or where are they currently studying?',
          optional: true,
          placeholder: 'University name',
        },
      ],
    },
    {
      fields: [
        {
          name: 'nominee_agreed',
          label: 'Have you spoken to them about this nomination?',
          options: [
            { value: 'yes', label: 'Yes, they’re happy to be contacted.' },
            { value: 'no', label: 'Not yet, but I think they’d be interested.' },
          ],
        },
      ],
    },
  ],
  promise: 'We’ll only use these details to invite your nominee.',
  send: 'Send nomination',
  writeTo: WRITE_TO_SUPPORT,
  sent: {
    title: 'Thank you for the nomination!',
    body: 'We’ll review it and reach out to invite them to apply. Know someone else who’d be great?',
    again: 'Nominate another',
  },
};

export const PAID_INTEREST: RequestForm = {
  kind: 'paid_interest',
  title: 'Hear when paid sessions open.',
  lead: 'Leave your email and we’ll write to you once mentors can offer paid sessions.',
  groups: [
    {
      fields: [
        { ...YOUR_NAME, name: 'name' },
        { ...YOUR_EMAIL, name: 'email' },
        {
          name: 'reason',
          label: 'What would you offer as a paid session?',
          optional: true,
          rows: 4,
        },
      ],
    },
  ],
  promise: 'We’ll only use this to tell you when paid sessions launch.',
  send: 'Tell me when it’s live',
  writeTo: WRITE_TO_SUPPORT,
  sent: {
    title: 'You’re on the list.',
    body: 'We’ll email you when paid sessions open.',
  },
};

const PARTNERSHIP_NAMES: Record<(typeof PARTNERSHIP_KINDS)[number], string> = {
  university: 'University',
  scholarship: 'Scholarship or funder',
  organization: 'Nonprofit, company or community',
  other: 'Something else',
};

export const PARTNERSHIP: RequestForm = {
  kind: 'partner',
  groups: [
    {
      fields: [
        { ...YOUR_NAME, name: 'name' },
        {
          ...YOUR_EMAIL,
          name: 'work_email',
          label: 'Work email',
          placeholder: 'you@organization.org',
        },
        {
          name: 'organization',
          label: 'Organization',
          placeholder: 'University, nonprofit or company',
          autoComplete: 'organization',
        },
        {
          name: 'partnership_kind',
          label: 'You’re reaching out as',
          pills: true,
          options: PARTNERSHIP_KINDS.map((value) => ({ value, label: PARTNERSHIP_NAMES[value] })),
        },
        {
          name: 'message',
          label: 'What do you have in mind?',
          placeholder: 'Scholarships to share, a session to run, mentors to bring…',
          rows: 3,
        },
      ],
    },
  ],
  promise: 'We’ll use these details only to reply to you.',
  send: 'Send request',
  writeTo: { address: PARTNERSHIP_EMAIL, draft: EMAILS.partner },
  sent: {
    title: 'Thanks, we’ve got it.',
    body: 'Your request is with the partnerships team. Expect a reply at the email you gave us.',
    again: 'Send another',
  },
};

/** The card that asks for a nomination. */
export const NOMINATE = {
  next: 'Your friend could be next',
  title: 'Know someone who’d make a great mentor?',
  body: 'Someone whose experience could make another person’s journey easier. Help us find them.',
  action: 'Nominate a mentor',
  effort: 'Takes under a minute',
  invite: 'Or invite someone',
  inviteNote: 'Copy the link and send it to friends who’d be great mentors.',
} as const;
