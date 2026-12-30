'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import { usePhoto } from '@/lib/usePhoto';
import { cx } from '@/lib/utils/cx';
import styles from './Avatar.module.css';

export type AvatarSize = 24 | 30 | 34 | 36 | 42 | 44 | 52 | 72 | 104;

type AvatarProps = {
  src?: string | null;
  /** Shown when there is no photo, or it will not load. */
  initials: string;
  /** The person's name, or "" when their name is written beside the photo. */
  alt: string;
  size?: AvatarSize;
  /** Behind the initials. */
  tone?: 'mint' | 'blue';
  className?: string;
};

export function Avatar({ src, initials, alt, size = 44, tone = 'mint', className }: AvatarProps) {
  const { photo, onError } = usePhoto(src);
  return (
    <span
      className={cx(styles.avatar, styles[tone], className)}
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
