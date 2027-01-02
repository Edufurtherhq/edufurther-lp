import { pagePath, type PageKey } from '@/lib/links';

export type FaqSet = {
  title: string;
  /** Comes before "Email us at". */
  lead: string;
  items: readonly { question: string; answer: string }[];
};

export const FAQ_ID = 'faq';

/**
 * Each answer was checked against the app, the backend and the help articles on 30 Dec 2026.
 * A change to credits, notice periods or who can mentor changes these too.
 */
export const FAQS = {
  mentee: {
    title: 'Answers to questions we get asked the most',
    lead: 'Have more questions or not sure if EduFurther is the right fit?',
    items: [
      {
        question: 'Is it free to book a mentor?',
        answer:
          'Yes, sessions are free today. Each booking uses one credit. You get one credit a month once your profile is set up, and you can earn up to three a month.',
      },
      {
        question: 'What can I get help with on EduFurther?',
        answer:
          'Choosing schools and programs, scholarship applications, statements and CVs, test preparation, and admission and visa interviews.',
      },
      {
        question: 'Can a mentor review my SOP or CV?',
        answer:
          'Yes. Choose a mentor who helps with document preparation. They give you feedback, and the writing stays yours.',
      },
      {
        question: 'How do I find the right mentor?',
        answer:
          'Create an account and tell us what you need help with and what you plan to study. We suggest mentors who fit, or you can search all of them yourself.',
      },
      {
        question: 'Are the mentorship sessions one-on-one?',
        answer: 'Yes. Each session is a private video call between you and one mentor.',
      },
      {
        question: 'Do I need to have a university or scholarship in mind before finding a mentor?',
        answer:
          'No. You can join while you’re still deciding, and a mentor can help you narrow down schools and funding.',
      },
      {
        question: 'Will my booking be confirmed right away?',
        answer:
          'Some mentors confirm bookings instantly, and others approve each request first. If a mentor declines or doesn’t reply in time, you get your credit back.',
      },
      {
        question: 'What if I need to reschedule or cancel a session?',
        answer:
          'Open the session in Bookings to move or cancel it. Do it at least 12 hours before the start to move it or get your credit back.',
      },
      {
        question: 'Can I access resources on EduFurther without booking a mentor?',
        answer: 'Yes. Scholarship Finder is free, and you don’t need an account to use it.',
      },
    ],
  },
  mentor: {
    title: 'Before you apply',
    lead: 'Wondering if mentoring is right for you?',
    items: [
      {
        question: 'Do I need to be a current student?',
        answer:
          'No. You can mentor if you’re studying, or have studied, for a master’s or PhD at a university outside your home country. Programs with only part of the study abroad count too.',
      },
      {
        question: 'Do I get paid?',
        answer: 'Not today. Mentors give their time for free.',
      },
      {
        question: 'How much time does mentoring take?',
        answer:
          'As much or as little as you choose. You set your weekly hours and pick sessions of 30, 45, 60 or 90 minutes.',
      },
      {
        question: 'Can I choose when I’m available to mentor?',
        answer:
          'Yes. You set your weekly hours, block dates, and take a break when you need one. Mentees can only book the times you leave open.',
      },
      {
        question: 'What do mentees usually ask for help with?',
        answer:
          'Mostly their documents, such as statements and CVs. Scholarships and choosing a school come next.',
      },
      {
        question: 'Can I mentor in more than one area?',
        answer: 'Yes. Pick every area you can help with when you apply.',
      },
      {
        question: 'What happens after I apply?',
        answer:
          'Our team reviews your application, typically within 48 hours, and emails you either way. Once you’re approved, you’re listed and mentees can book you.',
      },
    ],
  },
} as const satisfies Partial<Record<PageKey, FaqSet>>;

/** Named for who asks: the footer of every page links to them all. */
const FAQ_NAMES: Record<keyof typeof FAQS, string> = {
  mentee: 'Mentee FAQ',
  mentor: 'Mentor FAQ',
};

export const FAQ_LINKS = Object.entries(FAQ_NAMES).map(([page, label]) => ({
  label,
  href: `${pagePath(page as keyof typeof FAQS)}#${FAQ_ID}`,
}));
