import { cx } from '@/lib/utils/cx';
import styles from './Logo.module.css';

/** The wordmark's own size. */
const WIDTH = 630;
const HEIGHT = 84;

type LogoProps = {
  /** inverse: white, for navy grounds. */
  tone?: 'default' | 'inverse';
  /** px. The width follows. */
  height?: number;
  /** "" inside a link that already names itself. */
  alt?: string;
  /** Above the fold: fetched first, never lazy. */
  priority?: boolean;
};

/** Served as it is: one small pre-sized PNG, so no image transformation is billed. */
export function Logo({ tone = 'default', height = 24, alt = 'EduFurther', priority }: LogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- pre-sized; the optimizer would only add cost
    <img
      src="/brand/edufurther-logo-630.png"
      alt={alt}
      width={Math.round((height * WIDTH) / HEIGHT)}
      height={height}
      className={cx(styles.logo, tone === 'inverse' && styles.inverse)}
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
    />
  );
}
