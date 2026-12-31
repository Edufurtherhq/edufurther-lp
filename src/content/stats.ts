import type { StatItem } from '@/components/organisms/StatGrid/StatGrid';

/** What each number is called, the same on every page. */
export const STATS = {
  members: { key: 'communityMembers', label: 'community members' },
  minutes: { key: 'mentoringMinutes', label: 'mentoring minutes' },
  sessions: { key: 'sessionsHeld', label: 'sessions held' },
  mentees: { key: 'menteesHelped', label: 'mentees' },
  /** The same number, as the Mentors page opens with it. */
  menteeCommunity: { key: 'menteesHelped', label: 'mentee community' },
  rating: { key: 'averageRating', label: 'average mentor rating' },
} as const satisfies Record<string, StatItem>;

/** Beside the faces in a hero, while the numbers are too small to show. */
export const PROOF_IN_WORDS = 'Mentors who’ve navigated the journey';

/** What it costs to start, under a hero's buttons. */
export const FREE_TO_START = 'Free to sign up. Your first session is free.';
