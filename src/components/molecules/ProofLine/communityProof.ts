import { PROOF_IN_WORDS, STATS } from '@/content/stats';
import { figureText, statFigure, statText, type SiteStats } from '@/lib/format';

/** What the faces stand for: our numbers, or plain words while they are too small to show. */
export function communityProof(stats: SiteStats | null): string {
  const rating = statFigure(stats, STATS.rating.key);
  const said = [
    statText(stats, STATS.members),
    rating && `${figureText(rating)}/5 ${STATS.rating.label}`,
  ].filter(Boolean);
  return said.join(' · ') || PROOF_IN_WORDS;
}
