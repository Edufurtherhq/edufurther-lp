'use client';

import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { usePhoto } from '@/lib/usePhoto';
import { cx } from '@/lib/utils/cx';
import styles from './Portrait.module.css';

export type PortraitProps = {
  src: string | null;
  /** Shown when there is no photo, or it will not load. */
  initials: ReactNode;
  /** The point to keep in view when the photo is cropped, 0 to 1 from the top left. */
  focus?: { x: number; y: number } | null;
  /** How wide it is drawn, for the browser to pick a file. */
  sizes: string;
  /** Sets the shape: the photo fills it. Can set --portrait-ground, behind the initials. */
  className?: string;
};

/** A person's photo filling a card. Decorative: their name is written beside it. */
export function Portrait({ src, initials, focus, sizes, className }: PortraitProps) {
  const { photo, onError } = usePhoto(src);
  const at = focus && { '--focus': `${focus.x * 100}% ${focus.y * 100}%` };
  return (
    <span className={cx(styles.portrait, className)} aria-hidden="true">
      {photo ? (
        <Image
          src={photo}
          alt=""
          fill
          sizes={sizes}
          onError={onError}
          className={styles.photo}
          style={(at || undefined) as CSSProperties | undefined}
        />
      ) : (
        initials
      )}
    </span>
  );
}
