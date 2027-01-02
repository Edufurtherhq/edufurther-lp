import { plural } from '@/lib/format';

/**
 * The forms this site sends, and what each field takes. The browser checks a form with these
 * rules and our server checks it again; the backend has the last word, with the same limits.
 */
type Rule = {
  max: number;
  /** What to say when it is empty. Without one, it may be. */
  missing?: string;
  /** Another field that will do in its place, and what to say when both are empty. */
  or?: { field: string; missing: string };
  is?: 'email' | 'linkedin';
  /** Written by a person: a few words. Robots send one long one. */
  sentence?: true;
  oneOf?: readonly string[];
};

const PICK_ONE = 'Choose one';
const FEWEST_WORDS = 3;
/** Written without spaces between words, so they cannot be counted. */
const NO_SPACES =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u;
const isSentence = (text: string) =>
  NO_SPACES.test(text) || text.split(/\s+/).length >= FEWEST_WORDS;
const YES_NO = ['yes', 'no'] as const;
export const PARTNERSHIP_KINDS = ['university', 'scholarship', 'organization', 'other'] as const;

export const REQUESTS = {
  partner: {
    name: { max: 120, missing: 'Add your name' },
    organization: { max: 160, missing: 'Add your organization' },
    work_email: { max: 254, missing: 'Add your work email', is: 'email' },
    partnership_kind: { max: 20, missing: PICK_ONE, oneOf: PARTNERSHIP_KINDS },
    message: { max: 2000, missing: 'Tell us what you have in mind', sentence: true },
  },
  nomination: {
    nominator_name: { max: 120, missing: 'Add your name' },
    nominator_email: { max: 254, missing: 'Add your email address', is: 'email' },
    nominee_name: { max: 120, missing: 'Add their name' },
    nominee_email: {
      max: 254,
      is: 'email',
      or: { field: 'nominee_linkedin', missing: 'Add their email or LinkedIn' },
    },
    nominee_linkedin: { max: 200, is: 'linkedin' },
    nominee_school: { max: 160 },
    nominee_agreed: { max: 3, missing: PICK_ONE, oneOf: YES_NO },
  },
  paid_interest: {
    name: { max: 120, missing: 'Add your name' },
    email: { max: 254, missing: 'Add your email address', is: 'email' },
    reason: { max: 500 },
  },
} as const satisfies Record<string, Record<string, Rule>>;

export type RequestKind = keyof typeof REQUESTS;
/** The fields a form has, as the backend calls them. */
export type FieldName<K extends RequestKind> = keyof (typeof REQUESTS)[K] & string;
export type Answers = Readonly<Record<string, string>>;
export type FieldErrors = Readonly<Record<string, string>>;

/** What was typed or picked, and nothing else a form or a request may hold. */
export const answersFrom = (entries: Iterable<readonly [string, unknown]>): Answers =>
  Object.fromEntries(
    [...entries].filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
  );

/** Hidden from people. Only a robot fills it. */
export const TRAP = 'website';
/** Where the browser sends a form: our own server, which passes it on. */
export const REQUESTS_PATH = '/api/site-requests';

const LOOKS = {
  email: { like: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, say: 'Enter an email like name@example.com' },
  linkedin: {
    like: /^(https?:\/\/)?([a-z]{2,3}\.)?linkedin\.com\/in\/[^\s/?#]+/i,
    say: 'Enter a link like linkedin.com/in/their-name',
  },
} as const;

const rulesOf = (kind: RequestKind): Readonly<Record<string, Rule>> => REQUESTS[kind];

export const isRequestKind = (value: unknown): value is RequestKind =>
  typeof value === 'string' && Object.hasOwn(REQUESTS, value);

/** Cannot be left empty, whatever else is filled in. */
export const isRequired = (kind: RequestKind, name: string): boolean =>
  rulesOf(kind)[name]?.missing !== undefined;

/** A new answer to one field can put this one right: it is that field, or takes it instead. */
export const dependsOn = (kind: RequestKind, name: string, changed: string): boolean =>
  name === changed || rulesOf(kind)[name]?.or?.field === changed;

/** What is wrong with one answer and how to fix it, or null. */
export function checkField(kind: RequestKind, name: string, answers: Answers): string | null {
  const rule = rulesOf(kind)[name];
  const text = answers[name]?.trim();
  if (!rule) return null;
  if (!text)
    return rule.missing ?? (rule.or && !answers[rule.or.field]?.trim() ? rule.or.missing : null);
  const over = text.length - rule.max;
  if (over > 0) return `Remove ${over} ${plural(over, 'character')} to fit`;
  if (rule.oneOf && !rule.oneOf.includes(text)) return PICK_ONE;
  if (rule.sentence && !isSentence(text)) return 'Tell us a little more, in a sentence or two';
  return rule.is && !LOOKS[rule.is].like.test(text) ? LOOKS[rule.is].say : null;
}

/** Everything wrong with a form, in the order of its fields. */
export function checkRequest(kind: RequestKind, answers: Answers): FieldErrors {
  const errors: Record<string, string> = {};
  for (const name of Object.keys(REQUESTS[kind])) {
    const wrong = checkField(kind, name, answers);
    if (wrong) errors[name] = wrong;
  }
  return errors;
}

/** Fields the backend refused for a reason of its own. One we do not have is left out. */
export function refusedFields(kind: RequestKind, names: readonly string[]): FieldErrors {
  const rules = rulesOf(kind);
  return Object.fromEntries(
    names.flatMap((name) => {
      const rule = Object.hasOwn(rules, name) ? rules[name] : undefined;
      if (!rule) return [];
      if (rule.oneOf) return [[name, PICK_ONE]];
      return [[name, rule.is ? LOOKS[rule.is].say : 'Check this and try again']];
    }),
  );
}

/** A checked form as the backend takes it: known fields only, trimmed, and nothing empty. */
export function requestBody(kind: RequestKind, answers: Answers): Record<string, unknown> {
  const given = Object.entries(rulesOf(kind)).flatMap(([name, { oneOf }]) => {
    const text = answers[name]?.trim();
    return text ? [[name, oneOf === YES_NO ? text === 'yes' : text]] : [];
  });
  return { kind, ...Object.fromEntries(given) };
}
