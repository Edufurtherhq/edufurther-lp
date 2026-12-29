import type { ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import { Icon } from '../Icon/Icon';
import type { IconName } from '../Icon/iconNames';
import { LiveDot } from '../LiveDot/LiveDot';
import styles from './Chip.module.css';

type ChipProps = {
  /**
   * mint: outlined topic on navy. dark: solid navy. blue: soft blue.
   * white: outlined. soft: pale mint, on white. photo: see-through navy, over a photo.
   * soon, soon-on-dark, soon-on-blue: "Coming soon". live: a mint pill on navy.
   * alert: solid red.
   */
  tone:
    | 'mint'
    | 'white'
    | 'dark'
    | 'blue'
    | 'soft'
    | 'photo'
    | 'soon'
    | 'soon-on-dark'
    | 'soon-on-blue'
    | 'live'
    | 'alert';
  /** sm: a caption on a picture. */
  size?: 'sm';
  icon?: IconName;
  children: ReactNode;
};

/** A small label. It never does anything when pressed. */
export function Chip({ tone, size, icon, children }: ChipProps) {
  return (
    <span className={cx(styles.chip, styles[tone], size && styles[size])}>
      {tone === 'live' && <LiveDot tone="mint" />}
      {icon && <Icon name={icon} size={16} />}
      {children}
    </span>
  );
}
