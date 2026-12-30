import { Avatar, type AvatarSize } from '@/components/atoms/Avatar/Avatar';
import { cx } from '@/lib/utils/cx';
import styles from './AvatarStack.module.css';

export type StackPerson = { id: string; initials: string; src?: string | null };

type AvatarStackProps = {
  people: readonly StackPerson[];
  max?: number;
  size?: AvatarSize;
  /** The ring matches the ground behind the stack, so the faces look cut out. */
  ring?: 'white' | 'navy';
  /** Three faces on phones, two on the smallest, so the words beside them take two lines, not four. */
  fewOnPhones?: boolean;
};

/** Overlapping faces. Decorative: the line beside it says what they stand for. */
export function AvatarStack({
  people,
  max = 4,
  size = 34,
  ring = 'white',
  fewOnPhones,
}: AvatarStackProps) {
  return (
    <span
      className={cx(styles.stack, fewOnPhones && styles.few)}
      data-ring={ring}
      aria-hidden="true"
    >
      {people.slice(0, max).map((p) => (
        <Avatar
          key={p.id}
          src={p.src}
          initials={p.initials}
          alt=""
          size={size}
          className={styles.face}
        />
      ))}
    </span>
  );
}
