import { useId } from 'react';
import { CheckLine } from '@/components/molecules/CheckLine/CheckLine';
import { CommunityProof } from '@/components/molecules/CommunityProof/CommunityProof';
import { SectionHeader } from '@/components/molecules/SectionHeader/SectionHeader';
import { MENTEE_SEARCH } from '@/content/mentees';
import { FREE_TO_START } from '@/content/stats';
import type { Mentor } from '@/lib/backend';
import type { SiteStats } from '@/lib/format';
import { motionDelay, typedBy } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import { SearchForm } from '../SearchForm/SearchForm';
import styles from './MenteeHero.module.css';

type MenteeHeroProps = { stats: SiteStats | null; mentors: readonly Mentor[] };

const TITLE = ['Talk to someone who', 'already got in.'] as const;
/** The rest follows once the title is typed. */
const TYPED = typedBy(TITLE.join(' '));

export function MenteeHero({ stats, mentors }: MenteeHeroProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={styles.hero}>
      <div className={cx('site-wrap hero-words', styles.words)}>
        <CommunityProof stats={stats} mentors={mentors} size="lg" starred />
        <SectionHeader
          as="h1"
          id={id}
          motion="type"
          align="center"
          titleWidth={18}
          leadWidth={700}
          // The opening before it hands over to it.
          jumpTarget
          title={[TITLE[0], { text: TITLE[1], tone: 'action' }]}
          lead="Whether you’re chasing a fully funded scholarship, preparing for graduate school or figuring out where to begin, connect with people who have walked the path you’re trying to take."
        />
        <div className={cx('motion-rise', styles.search)} style={motionDelay(TYPED + 0.2)}>
          <SearchForm {...MENTEE_SEARCH} />
        </div>
        <div className="motion-rise" style={motionDelay(TYPED + 0.4)}>
          <CheckLine>{FREE_TO_START}</CheckLine>
        </div>
      </div>
    </section>
  );
}
