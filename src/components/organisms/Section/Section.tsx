import { useId, type ReactNode } from 'react';
import {
  SectionHeader,
  type SectionHeaderProps,
} from '@/components/molecules/SectionHeader/SectionHeader';
import { cx } from '@/lib/utils/cx';
import styles from './Section.module.css';

export type SectionProps = Pick<
  SectionHeaderProps,
  'title' | 'titleWidth' | 'motion' | 'eyebrow' | 'lead' | 'leadWidth'
> & {
  /** Lets a link lead here: focus moves to the title. */
  id?: string;
  /**
   * What it sits on. pale: light blue. night: navy, almost black. grid: pale blue with a grid, down to the foot of what is in it.
   * fade: that same grid, turning blue before the words start.
   * navy-grid: navy with a grid, and blue light in the middle.
   */
  ground?: 'page' | 'subtle' | 'pale' | 'navy' | 'night' | 'action' | 'grid' | 'navy-grid' | 'fade';
  /** Goes on from the one above it: no air over it. */
  follows?: boolean;
  /** sm: a quieter part of the page, with less air. */
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
} & (
    | {
        layout?: 'stacked';
        leadAt?: SectionHeaderProps['leadAt'];
        /** Beside the title where there is room. */
        aside?: ReactNode;
        /** Edge to edge, for a row that runs off both sides. */
        bleed?: boolean;
        /** On one line where there is room, not kept to the width of a paragraph. */
        wideTitle?: boolean;
        align?: never;
        sticky?: never;
        under?: never;
        foot?: never;
      }
    | {
        /** The title in a column of its own, and the content across from it. */
        layout: 'split';
        /** How the two columns meet: at the top, unless it says so. */
        align?: 'middle' | 'end';
        /** The title stays on screen while a longer list goes by, in a column a little narrower. */
        sticky?: boolean;
        /** Under the title: the way on. */
        under?: ReactNode;
        /** Under both columns. */
        foot?: ReactNode;
        leadAt?: never;
        aside?: never;
        bleed?: never;
        wideTitle?: never;
      }
  );

const ON_DARK: ReadonlySet<string> = new Set(['navy', 'night', 'navy-grid', 'action', 'fade']);

/** A titled band of a page. */
export function Section({
  id,
  ground = 'page',
  size = 'lg',
  follows,
  layout = 'stacked',
  leadAt = 'below',
  aside,
  bleed,
  wideTitle,
  align,
  sticky,
  under,
  foot,
  children,
  ...header
}: SectionProps) {
  const ownId = useId();
  const titleId = id ?? ownId;
  const title = (
    <SectionHeader
      {...header}
      id={titleId}
      jumpTarget={id !== undefined}
      leadAt={leadAt}
      tone={ON_DARK.has(ground) ? 'dark' : 'light'}
    />
  );
  return (
    <section
      aria-labelledby={titleId}
      className={cx(
        styles.section,
        styles[ground],
        styles[size],
        follows && styles.follows,
        Boolean(foot) && styles.footed,
        ground === 'grid' && 'grid-ground',
        ground === 'navy-grid' && 'navy-grid',
      )}
    >
      {layout === 'split' ? (
        <>
          <div
            className={cx(
              'site-wrap cols-2',
              styles.split,
              align && styles[align],
              sticky && styles.sticky,
            )}
          >
            {under ? (
              <div className={styles.side}>
                {title}
                {under}
              </div>
            ) : (
              title
            )}
            <div>{children}</div>
          </div>
          {foot && <div className="site-wrap">{foot}</div>}
        </>
      ) : (
        <>
          <div
            className={cx(
              'site-wrap',
              styles.top,
              // Words to read as you scroll are a paragraph, and take the width of one.
              !wideTitle &&
                leadAt === 'below' &&
                size !== 'sm' &&
                header.motion !== 'lit' &&
                styles.narrow,
            )}
          >
            {title}
            {aside}
          </div>
          <div className={bleed ? undefined : 'site-wrap'}>{children}</div>
        </>
      )}
    </section>
  );
}
