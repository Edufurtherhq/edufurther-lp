import type { EmailDraft, PageKey } from '@/lib/links';
import type { RequestKind } from '@/lib/siteRequests';

const draft = (subject: string, ...lines: string[]): EmailDraft => ({
  subject,
  body: ['Hi EduFurther team,', '', ...lines, '', 'Thank you,', ''].join('\n'),
});

/**
 * The email someone starts to us, by the page they are on or the form that could not be sent.
 * Blanks for what we need to help.
 */
export const EMAILS: Record<PageKey | RequestKind, EmailDraft> = {
  home: draft(
    'Question about EduFurther',
    'I have a question about EduFurther.',
    '',
    'My question: ',
    'I am a (student, mentor or partner): ',
  ),
  mentee: draft(
    'Help finding a mentor',
    'I would like help finding a mentor.',
    '',
    'What I need help with: ',
    'What I want to study: ',
    'Where I want to study: ',
  ),
  mentor: draft(
    'Question about becoming a mentor',
    'I would like to mentor on EduFurther and I have a question.',
    '',
    'My question: ',
    'What I studied, and where: ',
  ),
  partner: draft(
    'Partnering with EduFurther',
    'We would like to explore working with EduFurther.',
    '',
    'Organization and website: ',
    'My name and role: ',
    'How we would like to collaborate or partner: ',
  ),
  nomination: draft(
    'Nominating a mentor',
    'I know someone who would make a great mentor.',
    '',
    'Their name: ',
    'Their email or LinkedIn: ',
    'Where they studied: ',
    'Have I spoken to them about it: ',
  ),
  paid_interest: draft(
    'Paid sessions',
    'Please tell me when mentors can offer paid sessions.',
    '',
    'My name: ',
    'What I would offer: ',
  ),
};
