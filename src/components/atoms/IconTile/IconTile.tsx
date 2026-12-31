import type { CSSProperties, ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import { Icon, type IconProps } from '../Icon/Icon';
import styles from './IconTile.module.css';

type IconTileProps = Pick<IconProps, 'className'> & {
  /** px, side to side. */
  size: 24 | 26 | 28 | 34 | 40 | 44 | 52 | 60 | 64 | 72 | 96;
  round?: boolean;
  /** action: white on our blue. */
  tone?: 'action';
} & (
    | { name: IconProps['name']; iconSize: IconProps['size']; children?: never }
    /** A drawn mark in place of an icon, such as the rating star. */
    | { children: ReactNode; name?: never; iconSize?: never }
  );

/**
 * An icon in the middle of a filled tile, for decoration. Without a tone it is grey, unless
 * `className` sets `--tile-ground` or `--tile-ink`. `--tile-radius` rounds it differently.
 */
export function IconTile({
  name,
  size,
  iconSize,
  round,
  tone,
  className,
  children,
}: IconTileProps) {
  return (
    <span
      className={cx(styles.tile, round && styles.round, tone && styles[tone], className)}
      style={{ '--tile-size': `${size}px` } as CSSProperties}
    >
      {name ? <Icon name={name} size={iconSize} /> : children}
    </span>
  );
}
