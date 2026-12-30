import { StatTile, type StatTileProps } from '@/components/molecules/StatTile/StatTile';
import { atLeast, MINIMUMS, statFigure, type SiteStats, type StatKey } from '@/lib/format';
import { cx } from '@/lib/utils/cx';
import styles from './StatGrid.module.css';

export type StatItem = { key: StatKey; label: string; source?: string };

type StatGridProps = {
  stats: SiteStats | null;
  items: readonly StatItem[];
  variant?: StatTileProps['variant'];
};

const STAGGER_SECONDS = 0.12;

/** The numbers worth showing. A section with none of them has nothing to say, and hides too. */
export const shownStats = (stats: SiteStats | null, items: readonly StatItem[]) =>
  atLeast(
    MINIMUMS.tiles,
    items.flatMap((item) => {
      const figure = statFigure(stats, item.key);
      return figure ? [{ ...item, figure }] : [];
    }),
  );

export function StatGrid({ stats, items, variant }: StatGridProps) {
  const tiles = shownStats(stats, items);
  if (tiles.length === 0) return null;
  return (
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
  );
}
