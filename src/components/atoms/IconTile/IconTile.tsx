import type { CSSProperties } from 'react';
import { cx } from '@/lib/utils/cx';
import { Icon, type IconProps } from '../Icon/Icon';
import styles from './IconTile.module.css';

type IconTileProps = Pick<IconProps, 'name' | 'className'> & {
  /** px, side to side. */
  size: 24 | 26 | 28 | 34 | 40 | 44 | 52 | 60;
  iconSize: IconProps['size'];
  round?: boolean;
};

/**
 * An icon in the middle of a filled tile, for decoration. Grey unless `className` sets
 * `--tile-ground`, `--tile-ink` or `--tile-radius`.
 */
export function IconTile({ name, size, iconSize, round, className }: IconTileProps) {
  return (
    <span
      className={cx(styles.tile, round && styles.round, className)}
      style={{ '--tile-size': `${size}px` } as CSSProperties}
    >
      <Icon name={name} size={iconSize} />
    </span>
  );
}
