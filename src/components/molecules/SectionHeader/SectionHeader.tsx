import { Fragment, type ReactNode } from 'react';
import { AnimatedText } from '@/components/atoms/AnimatedText/AnimatedText';
import { motionDelay, WORD_STEP } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './SectionHeader.module.css';

/** Plain words, or words in a highlight colour. */
export type TitlePart = string | { text: string; tone: 'action' | 'mint' | 'muted' };

export type SectionHeaderProps = {
  title: string | readonly TitlePart[];
  /** Point the section's aria-labelledby at this. */
  id?: string;
  /** h1 is the page's own title, in the largest size, and arrives word by word. */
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
  const texts = parts.map((part) => (typeof part === 'string' ? part : part.text));
  const isPageTitle = Heading === 'h1';
  // Each part starts where the one before it ends.
  const delay = (i: number) =>
    0.1 + WORD_STEP * texts.slice(0, i).flatMap((text) => text.split(' ')).length;
  const words = (i: number) =>
    isPageTitle ? <AnimatedText text={texts[i]!} by="word" delay={delay(i)} /> : texts[i];
  return (
    <div className={cx(styles.header, styles[align], styles[tone], isPageTitle && styles.page)}>
      {eyebrow && <p className={cx('eyebrow', styles.eyebrow)}>{eyebrow}</p>}
      <Heading id={id} className={styles.title}>
        {parts.map((part, i) => (
          // The space sits between the spans: at the start of one it is dropped from the name.
          <Fragment key={i}>
            {i > 0 && ' '}
            {typeof part === 'string' ? (
              words(i)
            ) : (
              <span className={styles[part.tone]}>{words(i)}</span>
            )}
          </Fragment>
        ))}
      </Heading>
      {lead && (
        <p
          className={cx(styles.lead, isPageTitle && 'motion-rise')}
          style={isPageTitle ? motionDelay(0.8) : undefined}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
