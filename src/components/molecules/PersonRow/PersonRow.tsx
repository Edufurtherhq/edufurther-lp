import type { ReactNode } from 'react';
import { Avatar, type AvatarSize } from '@/components/atoms/Avatar/Avatar';
import { cx } from '@/lib/utils/cx';
import styles from './PersonRow.module.css';

type PersonRowProps = {
  photo: string | null;
  initials: string;
  name: string;
  /** What they studied, and where. Null: not known. */
  study: string | null;
  size?: AvatarSize;
  /** The study cut short, not on more lines. */
  oneLine?: boolean;
  /** Can set --person-name and --person-study, their sizes, and --person-ink, the study's colour. */
  className?: string;
  faceClassName?: string;
  /** At the end of the row. */
  children?: ReactNode;
};

/** Who someone is, in a drawn card. */
export function PersonRow({
  photo,
  initials,
  name,
  study,
  size,
  oneLine,
  className,
  faceClassName,
  children,
}: PersonRowProps) {
  return (
    <span className={cx(styles.row, className)}>
      <Avatar src={photo} initials={initials} alt="" size={size} className={faceClassName} />
      <span className={styles.who}>
        <b className={styles.name}>{name}</b>
        {study && <span className={cx(styles.study, oneLine && styles.cut)}>{study}</span>}
      </span>
      {children}
    </span>
  );
}
