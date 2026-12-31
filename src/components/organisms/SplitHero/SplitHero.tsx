import { useId, type ReactNode } from 'react';
import { CheckLine } from '@/components/molecules/CheckLine/CheckLine';
import { CommunityProof } from '@/components/molecules/CommunityProof/CommunityProof';
import {
  SectionHeader,
  type SectionHeaderProps,
} from '@/components/molecules/SectionHeader/SectionHeader';
import type { Mentor } from '@/lib/backend';
import type { SiteStats } from '@/lib/format';
import { motionDelay } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './SplitHero.module.css';

type SplitHeroProps = Pick<SectionHeaderProps, 'title' | 'titleWidth' | 'lead' | 'leadWidth'> & {
  stats: SiteStats | null;
  /** For the row of faces. */
  mentors: readonly Mentor[];
  buttons: ReactNode;
  /** Under them, what it takes. */
  note: string;
  /** The picture across from the words. */
  children: ReactNode;
};

/** The opening of a page: what it is about on one side, and a picture of it on the other. */
export function SplitHero({ stats, mentors, buttons, note, children, ...header }: SplitHeroProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={cx('grid-ground', styles.hero)}>
      <div className={cx('site-wrap cols-2', styles.columns)}>
        <div className="hero-words">
          <CommunityProof stats={stats} mentors={mentors} />
          <SectionHeader {...header} as="h1" id={id} />
          <div className="button-row motion-rise" style={motionDelay(0.95)}>
            {buttons}
          </div>
          <div className="motion-rise" style={motionDelay(1.05)}>
            <CheckLine>{note}</CheckLine>
          </div>
        </div>
        <div className="motion-rise" style={motionDelay(0.3)}>
          {children}
        </div>
      </div>
    </section>
  );
}
