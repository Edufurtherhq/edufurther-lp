import { useId, type ReactNode } from 'react';
import {
  SectionHeader,
  type SectionHeaderProps,
} from '@/components/molecules/SectionHeader/SectionHeader';
import { cx } from '@/lib/utils/cx';
import styles from './Section.module.css';

type SectionProps = Pick<
  SectionHeaderProps,
  'title' | 'titleWidth' | 'eyebrow' | 'lead' | 'leadAt'
> & {
  /** Lets a link lead here. */
  id?: string;
  /** What it sits on. */
  ground?: 'page' | 'subtle' | 'navy' | 'action';
  /** sm: a quieter part of the page, with less air. */
  size?: 'sm' | 'md' | 'lg';
  /** split: the title in a column of its own, and the content across from it. */
  layout?: 'stacked' | 'split';
  /** Beside the title where there is room. */
  aside?: ReactNode;
  /** Edge to edge, for a row that runs off both sides. */
  bleed?: boolean;
  children: ReactNode;
};

/** A titled band of a page. */
export function Section({
  id,
  layout = 'stacked',
  ground = 'page',
  size = 'lg',
  leadAt = 'below',
  aside,
  bleed,
  children,
  ...header
}: SectionProps) {
  const titleId = useId();
  const heading = (
    <SectionHeader
      {...header}
      id={titleId}
      leadAt={leadAt}
      tone={ground === 'navy' || ground === 'action' ? 'dark' : 'light'}
    />
  );
  const band = {
    id,
    'aria-labelledby': titleId,
    className: cx(styles.section, styles[ground], styles[size]),
  };
  if (layout === 'split') {
    return (
      <section {...band}>
        <div className={cx('site-wrap', styles.split)}>
          {heading}
          <div>{children}</div>
        </div>
      </section>
    );
  }
  return (
    <section {...band}>
      <div
        className={cx(
          'site-wrap',
          styles.top,
          leadAt === 'below' && size !== 'sm' && styles.narrow,
        )}
      >
        {heading}
        {aside}
      </div>
      <div className={bleed ? undefined : 'site-wrap'}>{children}</div>
    </section>
  );
}
