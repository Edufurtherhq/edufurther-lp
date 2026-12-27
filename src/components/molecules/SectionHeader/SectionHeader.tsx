import { Fragment, type ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import styles from './SectionHeader.module.css';

/** Plain words, or words in a highlight colour. */
export type TitlePart = string | { text: string; tone: 'action' | 'mint' | 'muted' };

type SectionHeaderProps = {
  title: string | readonly TitlePart[];
  /** Point the section's aria-labelledby at this. */
  id?: string;
  as?: 'h1' | 'h2' | 'h3';
  eyebrow?: string;
  lead?: ReactNode;
  align?: 'start' | 'center';
  /** The ground it sits on. */
  tone?: 'light' | 'dark';
};

export function SectionHeader({
  title,
  id,
  as: Heading = 'h2',
  eyebrow,
  lead,
  align = 'start',
  tone = 'light',
}: SectionHeaderProps) {
  const parts = typeof title === 'string' ? [title] : title;
  return (
    <div className={cx(styles.header, styles[align], styles[tone])}>
      {eyebrow && <p className={cx('eyebrow', styles.eyebrow)}>{eyebrow}</p>}
      <Heading id={id} className={styles.title}>
        {parts.map((part, i) => (
          // The space sits between the spans: at the start of one it is dropped from the name.
          <Fragment key={i}>
            {i > 0 && ' '}
            {typeof part === 'string' ? (
              part
            ) : (
              <span className={styles[part.tone]}>{part.text}</span>
            )}
          </Fragment>
        ))}
      </Heading>
      {lead && <p className={styles.lead}>{lead}</p>}
    </div>
  );
}
