import type { IconName } from '@/components/atoms/Icon/iconNames';
import { SCHOLARSHIP_FINDER } from '@/lib/links';

export type Tool = {
  name: string;
  body: string;
  icon: IconName;
  tone: 'blue' | 'navy' | 'mint';
  /** Null until it is live: it then shows as coming soon and is not a link. */
  href: string | null;
  /** What its link says once it is live. */
  go?: string;
};

export const COMING_SOON = 'Coming soon';
export const TRY_IT = 'Try it free';

export const TOOLS: readonly Tool[] = [
  {
    name: 'Scholarship Finder',
    body: 'Answer a few questions and see scholarships that fit you, including ones that reopen soon.',
    icon: 'workspace_premium',
    tone: 'blue',
    href: SCHOLARSHIP_FINDER,
    go: 'Find scholarships',
  },
  {
    name: 'Fundable',
    body: 'Find professors with funded positions in your field.',
    icon: 'science',
    tone: 'navy',
    href: null,
  },
  {
    name: 'Study Cost Calculator',
    body: 'Work out what your degree abroad will really cost, before you apply.',
    icon: 'calculate',
    tone: 'mint',
    href: null,
  },
];
