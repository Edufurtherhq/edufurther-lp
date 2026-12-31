import { useId, type ReactNode } from 'react';
import { SectionHeader, type TitlePart } from '@/components/molecules/SectionHeader/SectionHeader';
import styles from './EndCard.module.css';

export type EndCardProps = {
  title: readonly TitlePart[];
  lead: string;
  /** px. Where the lead wraps. */
  leadWidth?: number;
  /** Fills the card behind the words. Decoration. */
  backdrop: ReactNode;
  /** Over the title. */
  above?: ReactNode;
  /** The way on, under the words. */
  children: ReactNode;
};

/** A page's last word, on a dark card. */
export function EndCard({ title, lead, leadWidth, backdrop, above, children }: EndCardProps) {
  const id = useId();
  return (
    <div className="site-wrap site-end">
      <section aria-labelledby={id} className={styles.card} data-motion="">
        {backdrop}
        <div className={styles.words}>
          {above}
          <SectionHeader
            id={id}
            title={title}
            titleWidth={16}
            lead={lead}
            leadWidth={leadWidth}
            align="center"
            tone="dark"
          />
          {children}
        </div>
      </section>
    </div>
  );
}
