'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import { usePhoto } from '@/lib/usePhoto';
import { cx } from '@/lib/utils/cx';
import styles from './Avatar.module.css';

export type AvatarSize = 34 | 36 | 44 | 52;

type AvatarProps = {
  src?: string | null;
  /** Shown when there is no photo, or it will not load. */
  initials: string;
  /** The person's name, or "" when their name is written beside the photo. */
  alt: string;
  size?: AvatarSize;
  className?: string;
};

export function Avatar({ src, initials, alt, size = 44, className }: AvatarProps) {
  const { photo, onError } = usePhoto(src);
  return (
    <span
      className={cx(styles.avatar, className)}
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
