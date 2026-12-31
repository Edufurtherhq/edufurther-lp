import { PROOF_IN_WORDS, STATS } from '@/content/stats';
import type { Mentor } from '@/lib/backend';
import { figureText, statFigure, statText, type SiteStats } from '@/lib/format';
import { toFaces } from '@/lib/mentors';
import { ProofPill, type ProofPillProps } from '../ProofPill/ProofPill';
import { Rating } from '../Rating/Rating';
import styles from './CommunityProof.module.css';

type CommunityProofProps = Pick<ProofPillProps, 'tone' | 'size'> & {
  stats: SiteStats | null;
  /** For the row of faces. Without any it is not there. */
  mentors: readonly Mentor[];
  /** The rating as drawn on Mentees and Mentors: "rated 4.9", a star, "by mentees". */
  starred?: boolean;
};

/**
 * What opens every page: how many we are, the same number on each (owner, 31 Dec 2026), and our
 * rating, beside a few faces. Plain words while the numbers are too small to show.
 */
export function CommunityProof({ stats, mentors, starred, ...pill }: CommunityProofProps) {
  if (mentors.length === 0) return null;
  const members = statText(stats, STATS.members);
  const rating = statFigure(stats, STATS.rating.key);
  const plain = [members, rating && `${figureText(rating)}/5 ${STATS.rating.label}`];
  return (
    <div className="motion-rise">
      <ProofPill {...pill} people={toFaces(mentors)}>
        {starred && rating ? (
          <>
            {members && `${members} ·`}
            <span className={styles.rated}>
              <Rating value={rating.value} said={members ? 'rated' : 'Rated'} /> by mentees
            </span>
          </>
        ) : (
          plain.filter(Boolean).join(' · ') || PROOF_IN_WORDS
        )}
      </ProofPill>
    </div>
  );
}
