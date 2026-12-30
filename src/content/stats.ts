import type { StatItem } from '@/components/organisms/StatGrid/StatGrid';

/** What each number is called, the same on every page. */
export const STATS = {
  members: { key: 'communityMembers', label: 'community members' },
  minutes: { key: 'mentoringMinutes', label: 'mentoring minutes' },
  sessions: { key: 'sessionsHeld', label: 'sessions held' },
  mentees: { key: 'menteesHelped', label: 'mentees' },
  rating: { key: 'averageRating', label: 'average mentor rating' },
} as const satisfies Record<string, StatItem>;

/** Beside the faces in a hero, while the numbers are too small to show. */
export const PROOF_IN_WORDS = 'Mentors who’ve navigated the journey';
