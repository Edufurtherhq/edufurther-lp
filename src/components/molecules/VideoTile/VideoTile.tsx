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
  /** With their camera off, the light around them comes and goes. Put it in a Looping. */
  speaks?: boolean;
  /** Sets its shape, and can set `--video-radius`. */
  className?: string;
  /** Over the video. */
  children?: ReactNode;
};

/** Someone on a drawn call: their live photo stands in for their camera, which is off without one. */
export function VideoTile({ who, label, speaks, sizes, className, children }: VideoTileProps) {
  return (
    <span className={cx(styles.tile, className)}>
      <Portrait
        src={who.listed?.photo ?? null}
        initials={<Avatar initials={who.initials} alt="" size={104} speaks={speaks} />}
        focus={who.listed?.focus}
        sizes={sizes}
        className={styles.photo}
      />
      <span className={styles.label}>
        <Chip tone="photo">{label}</Chip>
      </span>
      {children}
    </span>
  );
}
