import type { ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import { Icon } from '../Icon/Icon';
import type { IconName } from '../Icon/iconNames';
import { LiveDot } from '../LiveDot/LiveDot';
import styles from './Chip.module.css';

type ChipProps = {
  /**
   * mint: outlined topic on navy. dark: solid navy. blue: soft blue.
   * on-dark: see-through, on navy. white: outlined. outline: only a line, on any color. mint-on-navy: mint words on solid navy.
   * quiet: grey, for what matters less. soft: pale mint, on white. photo: see-through navy, over a photo.
   * soon, soon-on-dark, soon-on-blue: "Coming soon". live: a mint pill on navy. available: the same, not in capitals.
   * green: something going well. bright: solid mint. alert: solid red. alarm: the same said softly, on navy.
   */
  tone:
    | 'mint'
    | 'white'
    | 'on-dark'
    | 'outline'
    | 'dark'
    | 'mint-on-navy'
    | 'blue'
    | 'quiet'
    | 'soft'
    | 'photo'
    | 'soon'
    | 'soon-on-dark'
    | 'soon-on-blue'
    | 'live'
    | 'available'
    | 'green'
    | 'bright'
    | 'alert'
    | 'alarm';
  /** sm: a caption on a picture. lg: 38px, as big as a small button. */
  size?: 'sm' | 'lg';
  icon?: IconName;
  /** A still dot, in the colour of the words. live has its own, but for size sm. */
  dot?: boolean;
  children: ReactNode;
};

/** A small label. It never does anything when pressed. */
export function Chip({ tone, size, icon, dot, children }: ChipProps) {
  return (
    <span className={cx(styles.chip, styles[tone], size && styles[size])}>
      {(tone === 'available' || (tone === 'live' && size !== 'sm')) && <LiveDot />}
      {dot && <LiveDot still />}
      {icon && <Icon name={icon} size={size === 'lg' ? 18 : 16} className={styles.glyph} />}
      {children}
    </span>
  );
}
