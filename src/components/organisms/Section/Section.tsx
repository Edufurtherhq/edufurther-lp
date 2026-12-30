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
  /** What it sits on. */
  ground?: 'page' | 'navy' | 'action';
  /** sm: a quieter part of the page, with less air. */
  size?: 'sm' | 'md' | 'lg';
  /** Beside the title where there is room. */
  aside?: ReactNode;
  /** Edge to edge, for a row that runs off both sides. */
  bleed?: boolean;
  children: ReactNode;
};

/** A titled band of a page. */
export function Section({
  ground = 'page',
  size = 'lg',
  leadAt = 'below',
  aside,
  bleed,
  children,
  ...header
}: SectionProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={cx(styles.section, styles[ground], styles[size])}>
      <div
        className={cx(
          'site-wrap',
          styles.top,
          leadAt === 'below' && size !== 'sm' && styles.narrow,
        )}
      >
        <SectionHeader
          {...header}
          id={id}
          leadAt={leadAt}
          tone={ground === 'page' ? 'light' : 'dark'}
        />
        {aside}
      </div>
      <div className={bleed ? undefined : 'site-wrap'}>{children}</div>
    </section>
  );
}
