import type { ReactNode } from 'react';
import type { IconName } from '@/components/atoms/Icon/iconNames';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { cx } from '@/lib/utils/cx';
import styles from './ColorCard.module.css';

type ColorCardProps = {
  tone: 'blue' | 'mint' | 'navy' | 'outline';
  icon: IconName;
  tile?: 60 | 64;
  /** Who it is for. */
  eyebrow?: string;
  /** Words, or the link that covers the card. */
  title: ReactNode;
  body: string;
  /**
   * Can set --card-radius, --card-pad, --card-gap, --card-h (its least height), --tile-radius.
   */
  className?: string;
  /** Under the words. */
  children?: ReactNode;
};

/** A big card in one of our colors, in a list. It lifts under the pointer: it always leads somewhere. */
export function ColorCard({
  tone,
  icon,
  tile = 60,
  eyebrow,
  title,
  body,
  className,
  children,
}: ColorCardProps) {
  return (
    <li className={cx(styles.card, styles[tone], className)}>
      <IconTile name={icon} size={tile} iconSize={30} className={styles.icon} />
      <div className={styles.words}>
        {eyebrow && <p className={cx('eyebrow', styles.who)}>{eyebrow}</p>}
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.body}>{body}</p>
      </div>
      {children}
    </li>
  );
}
