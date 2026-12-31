import type { PageKey } from '@/lib/links';

/** Whose journey the maps draw. */
export const MAP_ORIGIN = 'Amaka, in Lagos';

type Line = { initials: string; who: string; says: string };
export type Talk = {
  asks: Line;
  answers: Line;
  /** The end of the page's title, in mint on its share image. */
  mint: string;
};

const student = (says: string): Line => ({ initials: 'AO', who: 'Student · Lagos', says });
const mentor = (says: string): Line => ({ initials: 'TF', who: 'Mentor · Bristol', says });

/**
 * A question and its answer for each page: on its share image, and Home's in the hero too.
 * Scenes, not real people. Run `pnpm og:render` after a change.
 */
export const TALKS: Record<PageKey, Talk> = {
  home: {
    asks: student('Which schools actually fund international students?'),
    answers: mentor(
      'Let’s look at your profile first. I’ll share the shortlist that worked for me.',
    ),
    mint: 'made it there',
  },
  mentee: {
    asks: student('Can someone read my SOP before I apply?'),
    answers: mentor('Yes. Send me your draft and we’ll go through it together on our call.'),
    mint: 'grad school mentor',
  },
  mentor: {
    asks: student('How did you get your scholarship?'),
    answers: mentor('I’ll show you what I did. I’m free on Saturday, so pick a time.'),
    mint: 'grad school mentor',
  },
  partner: {
    asks: student('Is there funding for students like me?'),
    answers: {
      initials: 'YO',
      who: 'Your organisation',
      says: 'Yes. Here’s our scholarship, and what we look for when you apply.',
    },
    mint: 'EduFurther',
  },
};
