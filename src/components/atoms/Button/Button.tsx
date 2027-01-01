import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '@/lib/utils/cx';
import { ArrowCircle } from '../ArrowCircle/ArrowCircle';
import { Icon } from '../Icon/Icon';
import type { IconName } from '../Icon/iconNames';
import { SmartLink } from '../SmartLink/SmartLink';
import styles from './Button.module.css';

type Common = {
  /** quiet: a grey pill beside something else. done: the same, for a moment. dark: navy, and always with an arrow in a mint circle. white: solid, with a grey line around it, on any ground. */
  variant?:
    | 'primary'
    | 'secondary'
    | 'secondary-outlined'
    | 'quiet'
    | 'done'
    | 'text'
    | 'text-on-dark'
    | 'primary-on-dark'
    | 'dark'
    | 'white';
  /** pill: the round 52px action inside a search bar. */
  size?: 'sm' | 'lg' | 'pill';
  fullWidth?: boolean;
  /** Ends in an arrow in a circle, as the dark one always does. */
  arrow?: boolean;
  icon?: IconName;
  iconPosition?: 'leading' | 'trailing';
  className?: string;
  children: ReactNode;
};

type LinkProps = Common & { href: string } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    'href' | 'children' | 'className'
  >;
type ActionProps = Common & {
  href?: undefined;
  /** The action it started is running: keeps its place and name, ignores presses. */
  busy?: boolean;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>;

export type ButtonProps = LinkProps | ActionProps;

/** With `href` it goes somewhere, so it is a link. Without, it does something. */
export function Button({
  variant = 'primary',
  size = 'lg',
  fullWidth,
  arrow = variant === 'dark',
  icon,
  iconPosition = 'trailing',
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cx(
    styles.button,
    styles[variant],
    styles[size],
    arrow && styles.arrow,
    fullWidth && styles.full,
    className,
  );
  const glyph = icon && <Icon name={icon} size={18} />;
  const content = (
    <>
      {iconPosition === 'leading' && glyph}
      <span>{children}</span>
      {arrow ? <ArrowCircle /> : iconPosition === 'trailing' && glyph}
    </>
  );

  if (rest.href !== undefined) {
    const { href, ...anchor } = rest;
    return (
      <SmartLink href={href} className={classes} {...anchor}>
        {content}
      </SmartLink>
    );
  }

  const { busy, onClick, type = 'button', href: _href, ...button } = rest;
  return (
    <button
      {...button}
      type={type}
      className={classes}
      aria-busy={busy || undefined}
      aria-disabled={busy || button['aria-disabled']}
      // Not `disabled`: focus would be lost while the form sends.
      onClick={busy ? (e) => e.preventDefault() : onClick}
    >
      {content}
    </button>
  );
}
