import { cx } from '@/lib/utils/cx';
import { IconButton } from '../IconButton/IconButton';
import styles from './PauseButton.module.css';

type PauseButtonProps = {
  /** What moves, e.g. "Schools". Names the button. */
  label: string;
  paused: boolean;
  onToggle: () => void;
  /** Under the box, where it would cover something in it. Leave it room. */
  below?: boolean;
  className?: string;
};

/**
 * Stops and starts something that moves for over five seconds (WCAG 2.2.2). Put
 * data-motion on the box it belongs to: it shows while a pointer is over that box,
 * and always on touch. With reduced motion nothing moves, so it is not there.
 */
export function PauseButton({ label, paused, onToggle, below, className }: PauseButtonProps) {
  return (
    <IconButton
      icon={paused ? 'play_arrow' : 'pause'}
      label={`${paused ? 'Play' : 'Pause'}: ${label}`}
      className={cx(styles.toggle, paused && styles.paused, below && styles.below, className)}
      onClick={onToggle}
    />
  );
}
