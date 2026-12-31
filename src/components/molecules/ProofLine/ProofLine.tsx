import { Rating } from '@/components/molecules/Rating/Rating';
import { PROOF_IN_WORDS, STATS } from '@/content/stats';
import { statFigure, type SiteStats } from '@/lib/format';
import styles from './ProofLine.module.css';

type ProofLineProps = {
  /** What mentors have done, in a number: "450+ sessions held". Null while it is too small to show. */
  claim: string | null;
  stats: SiteStats | null;
};

/** Our numbers, beside the faces in a page's opening. Plain words while they are too small to show. */
export function ProofLine({ claim, stats }: ProofLineProps) {
  const rating = statFigure(stats, STATS.rating.key);
  if (!claim && !rating) return PROOF_IN_WORDS;
  return (
    <>
      {claim && (rating ? `${claim} ·` : claim)}
      {rating && (
        <span className={styles.rated}>
          <Rating value={rating.value} said={claim ? 'rated' : 'Rated'} /> by mentees
        </span>
      )}
    </>
  );
}
