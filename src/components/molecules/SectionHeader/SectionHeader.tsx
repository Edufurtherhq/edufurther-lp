import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { AnimatedText, type TextMotion } from '@/components/atoms/AnimatedText/AnimatedText';
import { motionDelay, typedBy } from '@/lib/motion/delay';
import { cx } from '@/lib/utils/cx';
import styles from './SectionHeader.module.css';

/** Plain words, or words in a highlight colour. */
export type TitlePart = string | { text: string; tone: 'action' | 'mint' | 'muted' };

export type SectionHeaderProps = {
  title: string | readonly TitlePart[];
  /** Point the section's aria-labelledby at this. */
  id?: string;
  /**
   * h1 is the page's own title, in the largest size.
   * h3 is a chapter within a section, a step smaller.
   */
  as?: 'h1' | 'h2' | 'h3';
  /** A link on this page leads to it: focus moves here, and it stops clear of what sticks to the top. */
  jumpTarget?: boolean;
  eyebrow?: string;
  /** A list of strings: a paragraph each. */
  lead?: ReactNode | readonly string[];
  /** beside: across from the title, at its foot. column: the same, in a column of its own. */
  leadAt?: 'below' | 'beside' | 'column';
  /** px. Where the lead wraps, where the design sets it. A list of paragraphs has a width of its own. */
  leadWidth?: number;
  align?: 'start' | 'center';
  /** How its words come in. The page's own title arrives; others are simply there. */
  motion?: TextMotion;
  /** Where the title breaks, in characters, where the design sets it. */
  titleWidth?: number;
  /** The ground it sits on. */
  tone?: 'light' | 'dark';
};

export function SectionHeader({
  title,
  id,
  as: Heading = 'h2',
  motion = Heading === 'h1' ? 'arrive' : undefined,
  jumpTarget,
  eyebrow,
  lead,
  leadAt = 'below',
  leadWidth,
  align = 'start',
  titleWidth,
  tone = 'light',
}: SectionHeaderProps) {
  const parts = typeof title === 'string' ? [title] : title;
  const texts = parts.map((part) => (typeof part === 'string' ? part : part.text));
  const isPageTitle = Heading === 'h1';
  const words = (i: number) =>
    motion ? (
      <AnimatedText
        text={texts[i]!}
        motion={motion}
        delay={motion === 'arrive' ? 0.1 : 0}
        before={texts.slice(0, i).join(' ')}
      />
    ) : (
      texts[i]
    );
  const below = leadAt === 'below';
  const heading = (
    <>
      {eyebrow && <p className={cx('eyebrow', styles.eyebrow)}>{eyebrow}</p>}
      <Heading
        id={id}
        tabIndex={jumpTarget ? -1 : undefined}
        className={cx(styles.title, jumpTarget && styles.jumpTarget)}
        style={titleWidth ? { maxWidth: `${titleWidth}ch` } : undefined}
      >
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
    </>
  );
  return (
    <div
      className={cx(
        below ? styles.header : styles[leadAt],
        below && styles[align],
        styles[tone],
        styles[Heading],
        below && Boolean(lead) && styles.led,
      )}
      style={leadWidth ? ({ '--lead-width': `${leadWidth}px` } as CSSProperties) : undefined}
    >
      {below ? heading : <div className={styles.header}>{heading}</div>}
      {Array.isArray(lead) ? (
        <div className={styles.paragraphs}>
          {lead.map((words: string) => (
            <p key={words} className={styles.lead}>
              {words}
            </p>
          ))}
        </div>
      ) : (
        lead && (
          <p
            className={cx(styles.lead, isPageTitle && 'motion-rise')}
            style={
              isPageTitle
                ? motionDelay(motion === 'type' ? typedBy(texts.join(' ')) : 0.8)
                : undefined
            }
          >
            {lead}
          </p>
        )
      )}
    </div>
  );
}
