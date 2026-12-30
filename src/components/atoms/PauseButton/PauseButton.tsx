import { cx } from '@/lib/utils/cx';
import { Icon } from '../Icon/Icon';
import styles from './PauseButton.module.css';

type PauseButtonProps = {
  /** What moves, e.g. "Schools". Names the button. */
  label: string;
  paused: boolean;
  onToggle: () => void;
  className?: string;
};

/**
 * Stops and starts something that moves for over five seconds (WCAG 2.2.2). Put
 * data-motion on the box it belongs to: it shows while a pointer is over that box,
 * and always on touch. With reduced motion nothing moves, so it is not there.
 */
export function PauseButton({ label, paused, onToggle, className }: PauseButtonProps) {
  return (
    <button
      type="button"
      className={cx(styles.toggle, paused && styles.paused, className)}
      aria-label={`${paused ? 'Play' : 'Pause'}: ${label}`}
      onClick={onToggle}
    >
      <Icon name={paused ? 'play_arrow' : 'pause'} size={20} />
    </button>
  );
}
