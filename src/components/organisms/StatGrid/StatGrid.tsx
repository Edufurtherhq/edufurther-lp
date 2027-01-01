import { StatTile, type StatTileProps } from '@/components/molecules/StatTile/StatTile';
import { atLeast, MINIMUMS, statFigure, type SiteStats, type StatKey } from '@/lib/format';
import { cx } from '@/lib/utils/cx';
import { Section, type SectionProps } from '../Section/Section';
import styles from './StatGrid.module.css';

export type StatItem = { key: StatKey; label: string; source?: string };

type StatGridProps = Pick<
  SectionProps,
  'eyebrow' | 'title' | 'titleWidth' | 'lead' | 'leadAt' | 'ground' | 'size'
> & {
  stats: SiteStats | null;
  items: readonly StatItem[];
  variant?: StatTileProps['variant'];
};

const STAGGER_SECONDS = 0.12;

const shownStats = (stats: SiteStats | null, items: readonly StatItem[]) =>
  atLeast(
    MINIMUMS.tiles,
    items.flatMap((item) => {
      const figure = statFigure(stats, item.key);
      return figure ? [{ ...item, figure }] : [];
    }),
  );

/** The numbers worth showing, under a title. With none of them it has nothing to say, and hides. */
export function StatGrid({ stats, items, variant, ...section }: StatGridProps) {
  const tiles = shownStats(stats, items);
  if (tiles.length === 0) return null;
  return (
    <div className={styles.stats}>
      <Section {...section}>
        <ul className={cx('cols-4', styles.grid)} data-count={tiles.length}>
          {tiles.map(({ key, ...tile }, i) => (
            <li key={key}>
              <StatTile
                {...tile}
                variant={variant}
                star={key === 'averageRating'}
                delay={i * STAGGER_SECONDS}
              />
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
