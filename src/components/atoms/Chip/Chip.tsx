import type { ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import { Icon } from '../Icon/Icon';
import type { IconName } from '../Icon/iconNames';
import { LiveDot } from '../LiveDot/LiveDot';
import styles from './Chip.module.css';

type ChipProps = {
  /**
   * mint: outlined topic on navy. dark: solid navy. blue: soft blue.
   * soft: pale mint, on white. photo: see-through navy, over a photo.
   * soon, soon-on-dark, soon-on-blue: "Coming soon". live: a mint pill on navy.
   */
  tone:
    'mint' | 'dark' | 'blue' | 'soft' | 'photo' | 'soon' | 'soon-on-dark' | 'soon-on-blue' | 'live';
  icon?: IconName;
  children: ReactNode;
};

/** A small label. It never does anything when pressed. */
export function Chip({ tone, icon, children }: ChipProps) {
  return (
    <span className={cx(styles.chip, styles[tone])}>
      {tone === 'live' && <LiveDot tone="mint" />}
      {icon && <Icon name={icon} size={16} />}
      {children}
    </span>
  );
}
