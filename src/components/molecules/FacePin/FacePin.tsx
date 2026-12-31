import type { ReactNode } from 'react';
import { Avatar, type AvatarSize } from '@/components/atoms/Avatar/Avatar';
import { Chip } from '@/components/atoms/Chip/Chip';
import { cx } from '@/lib/utils/cx';
import styles from './FacePin.module.css';

type FacePinProps = {
  photo: string | null;
  initials: string;
  size: AvatarSize;
  /** sm: a caption. */
  labelSize?: 'sm';
  /** Moves it. Can set --pin-gap, between the face and its label. */
  className?: string;
  faceClassName?: string;
  labelClassName?: string;
  /** The label. */
  children: ReactNode;
};

/** A face with a place under it, for a picture. Whoever draws the picture says where it goes. */
export function FacePin({
  photo,
  initials,
  size,
  labelSize,
  className,
  faceClassName,
  labelClassName,
  children,
}: FacePinProps) {
  return (
    <span className={cx(styles.pin, className)}>
      <Avatar
        src={photo}
        initials={initials}
        alt=""
        size={size}
        className={cx(styles.face, faceClassName)}
      />
      <span className={cx(styles.label, labelClassName)}>
        <Chip tone="white" size={labelSize}>
          {children}
        </Chip>
      </span>
    </span>
  );
}
