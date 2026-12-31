import { Avatar, type AvatarSize } from '@/components/atoms/Avatar/Avatar';
import { cx } from '@/lib/utils/cx';
import styles from './ChatRow.module.css';

type ChatRowProps = {
  initials: string;
  size: AvatarSize;
  name: string;
  /** When they last wrote. */
  at: string;
  /** The last message, cut to a line. */
  says: string;
  unread?: number;
  /** Can set --chat-pad, --chat-name, --chat-says, --chat-at and its colours: --chat-at-ink, --chat-new, --avatar-ground, --avatar-ink. */
  className?: string;
};

/** One conversation in a drawn list of them. */
export const ChatRow = ({ initials, size, name, at, says, unread, className }: ChatRowProps) => (
  <span className={cx(styles.row, className)}>
    <Avatar initials={initials} alt="" size={size} />
    <span className={styles.words}>
      <span className={styles.top}>
        <b className={styles.name}>{name}</b>
        <span className={styles.at}>{at}</span>
      </span>
      <span className={styles.says}>{says}</span>
    </span>
    {unread && <span className={styles.new}>{unread}</span>}
  </span>
);
