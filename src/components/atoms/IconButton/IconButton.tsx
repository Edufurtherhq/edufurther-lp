import type { ButtonHTMLAttributes } from 'react';
import { cx } from '@/lib/utils/cx';
import { Icon } from '../Icon/Icon';
import type { IconName } from '../Icon/iconNames';
import styles from './IconButton.module.css';

type IconButtonProps = {
  icon: IconName;
  /** What it does. The icon alone says nothing to a screen reader. */
  label: string;
  iconSize?: 20 | 22;
  /** Its colours, and any other size or place. */
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' | 'children' | 'className' | 'type'>;

/** A button that is only an icon: round, and never too small to tap. */
export function IconButton({ icon, label, iconSize = 20, className, ...rest }: IconButtonProps) {
  return (
    <button {...rest} type="button" className={cx(styles.button, className)} aria-label={label}>
      <Icon name={icon} size={iconSize} />
    </button>
  );
}
