import type { ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import { AvatarStack, type StackPerson } from '../AvatarStack/AvatarStack';
import styles from './ProofPill.module.css';

export type ProofPillProps = {
  people: readonly StackPerson[];
  tone?: 'light' | 'dark';
  /** lg: more and bigger faces, for a page's opening. */
  size?: 'md' | 'lg';
  /** The proof itself; may hold a Rating. */
  children: ReactNode;
};

export function ProofPill({ people, tone = 'light', size = 'md', children }: ProofPillProps) {
  return (
    <div className={cx(styles.pill, styles[tone])}>
      {people.length > 0 && (
        <AvatarStack
          people={people}
          {...(size === 'lg' && { max: 5, size: 44 })}
          ring={tone === 'light' ? 'white' : 'navy'}
          fewOnPhones
        />
      )}
      <span className={styles.text}>{children}</span>
    </div>
  );
}
