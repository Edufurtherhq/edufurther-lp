import { PAGES } from '@/content/pages';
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
  home: {
    title: 'The questions people ask first',
    lead: 'Can’t find your question?',
    items: [
      {
        question: 'What is EduFurther?',
        answer:
          'EduFurther connects people applying to graduate school abroad with mentors who have done it. You book a one-on-one video session and get advice from someone who has been through it.',
      },
      {
        question: 'Who is it for?',
        answer:
          'Anyone planning to apply for a master’s, an MBA or a PhD abroad. You can join even if you haven’t chosen a school or country yet.',
      },
      {
        question: 'Who are the mentors?',
        answer:
          'People who are studying, or have studied, for a master’s or PhD at a university outside their home country. Our team reviews each mentor application before listing the mentor.',
      },
      {
        question: 'Is EduFurther free?',
        answer:
          'Yes. Accounts and mentor sessions are free today. Mentees book with credits, which they get at no cost.',
      },
      {
        question: 'How do sessions happen?',
        answer:
          'On a one-on-one video call, using EduFurther video or Google Meet. Your booking has the link, and EduFurther video opens in your browser with nothing to download.',
      },
      {
        question: 'Which countries can I get help with?',
        answer:
          'It depends on where our mentors have studied, and that grows as more join. Search on this page by country, school or program to see who can help.',
      },
      {
        question: 'How do you handle my personal information?',
        answer:
          'We don’t sell your data. You can delete your account in Settings, and our Privacy Policy explains what we collect and why.',
      },
    ],
  },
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

/**
 * A page's own questions, or the general ones on Home while it has none to show. Always the
 * full address: Privacy, Terms and the not-found page sit under "home" without being it.
 */
export const faqHref = (from: PageKey): string =>
  `${pagePath(from in FAQS && !PAGES[from].soon ? from : 'home')}#${FAQ_ID}`;
