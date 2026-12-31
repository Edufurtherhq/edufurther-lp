'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import { usePhoto } from '@/lib/usePhoto';
import { cx } from '@/lib/utils/cx';
import styles from './Avatar.module.css';

export type AvatarSize = 30 | 34 | 36 | 42 | 44 | 48 | 52 | 72 | 104;

export type AvatarProps = {
  src?: string | null;
  /** Shown when there is no photo, or it will not load. */
  initials: string;
  /** The person's name, or "" when their name is written beside the photo. */
  alt: string;
  size?: AvatarSize;
  /** Behind the initials. */
  tone?: 'mint' | 'blue';
  /** Light comes and goes around them. Put it in a Looping. --glow-ink, --glow-to: its colour and reach. */
  speaks?: boolean;
  className?: string;
};

export function Avatar({
  src,
  initials,
  alt,
  size = 44,
  tone = 'mint',
  speaks,
  className,
}: AvatarProps) {
  const { photo, onError } = usePhoto(src);
  return (
    <span
      className={cx(styles.avatar, styles[tone], speaks && 'motion-loop motion-glow', className)}
      style={{ '--avatar-size': `${size}px` } as CSSProperties}
      {...(!photo && (alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true }))}
    >
      {photo ? (
        <Image src={photo} alt={alt} width={size} height={size} onError={onError} />
      ) : (
        initials
      )}
    </span>
  );
}
