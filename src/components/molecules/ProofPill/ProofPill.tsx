import type { ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import { AvatarStack, type StackPerson } from '../AvatarStack/AvatarStack';
import styles from './ProofPill.module.css';

type ProofPillProps = {
  people: readonly StackPerson[];
  tone?: 'light' | 'dark';
  /** The proof itself; may hold a Rating. */
  children: ReactNode;
};

export function ProofPill({ people, tone = 'light', children }: ProofPillProps) {
  return (
    <div className={cx(styles.pill, styles[tone])}>
      {people.length > 0 && (
        <AvatarStack people={people} ring={tone === 'light' ? 'white' : 'navy'} fewOnPhones />
      )}
      <span className={styles.text}>{children}</span>
    </div>
  );
}
