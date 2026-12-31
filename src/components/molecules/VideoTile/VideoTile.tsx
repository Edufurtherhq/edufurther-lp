import type { ReactNode } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Chip } from '@/components/atoms/Chip/Chip';
import { Portrait, type PortraitProps } from '@/components/atoms/Portrait/Portrait';
import type { WithProfile } from '@/lib/mentors';
import { cx } from '@/lib/utils/cx';
import styles from './VideoTile.module.css';

type VideoTileProps = Pick<PortraitProps, 'sizes'> & {
  who: WithProfile<{ initials: string }>;
  /** Written on their video. */
  label: string;
  /** Sets its shape, and can set `--video-radius`. */
  className?: string;
  /** Over the video. */
  children?: ReactNode;
};

/** Someone on a drawn call: their live photo stands in for their camera, which is off without one. */
export function VideoTile({ who, label, sizes, className, children }: VideoTileProps) {
  return (
    <span className={cx(styles.tile, className)}>
      {who.listed?.photo ? (
        <Portrait
          src={who.listed.photo}
          initials={who.initials}
          focus={who.listed.focus}
          sizes={sizes}
          className={styles.photo}
        />
      ) : (
        <Avatar initials={who.initials} alt="" size={104} className={styles.off} />
      )}
      <span className={styles.label}>
        <Chip tone="photo">{label}</Chip>
      </span>
      {children}
    </span>
  );
}
