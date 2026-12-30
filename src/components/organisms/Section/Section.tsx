import { useId, type ReactNode } from 'react';
import {
  SectionHeader,
  type SectionHeaderProps,
} from '@/components/molecules/SectionHeader/SectionHeader';
import { cx } from '@/lib/utils/cx';
import styles from './Section.module.css';

type SectionProps = Pick<
  SectionHeaderProps,
  'title' | 'titleWidth' | 'lit' | 'eyebrow' | 'lead'
> & {
  /** Lets a link lead here: focus moves to the title. */
  id?: string;
  /** What it sits on. */
  ground?: 'page' | 'subtle' | 'navy' | 'action';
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
      }
    | {
        /** The title in a column of its own, and the content across from it. */
        layout: 'split';
        leadAt?: never;
        aside?: never;
        bleed?: never;
      }
  );

/** A titled band of a page. */
export function Section({
  id,
  ground = 'page',
  size = 'lg',
  layout = 'stacked',
  leadAt = 'below',
  aside,
  bleed,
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
      tone={ground === 'navy' || ground === 'action' ? 'dark' : 'light'}
    />
  );
  return (
    <section aria-labelledby={titleId} className={cx(styles.section, styles[ground], styles[size])}>
      {layout === 'split' ? (
        <div className={cx('site-wrap cols-2', styles.split)}>
          {title}
          <div>{children}</div>
        </div>
      ) : (
        <>
          <div
            className={cx(
              'site-wrap',
              styles.top,
              leadAt === 'below' && size !== 'sm' && styles.narrow,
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
