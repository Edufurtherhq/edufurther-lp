import { cx } from '@/lib/utils/cx';
import styles from './Logo.module.css';

const WORDMARK = { src: '/brand/edufurther-logo-630.png', width: 630, height: 84 };
/** The icon alone. */
const MARK = { src: '/brand/edufurther-mark-256.png', width: 256, height: 110 };

type LogoProps = {
  /** inverse: white, for navy grounds. */
  tone?: 'default' | 'inverse';
  /** px. The width follows. */
  height?: number;
  /** "" inside a link that already names itself. */
  alt?: string;
  /** Above the fold: fetched first, never lazy. */
  priority?: boolean;
  /** The icon alone, beside our name in words. */
  mark?: boolean;
  /** On phones and small tablets the icon alone stands in for the wordmark. Only the one shown is fetched. */
  markOnPhones?: boolean;
};

/** Served as it is: small pre-sized PNGs, so no image transformation is billed. */
export function Logo({
  tone = 'default',
  height = 24,
  alt = 'EduFurther',
  priority,
  mark,
  markOnPhones,
}: LogoProps) {
  const { src, width, height: full } = mark ? MARK : WORDMARK;
  const image = (
    // eslint-disable-next-line @next/next/no-img-element -- pre-sized; the optimizer would only add cost
    <img
      src={src}
      alt={alt}
      width={Math.round((height * width) / full)}
      height={height}
      className={cx(styles.logo, tone === 'inverse' && styles.inverse)}
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
    />
  );
  if (!markOnPhones) return image;
  return (
    <picture>
      <source
        media="(max-width: 760px)"
        srcSet={MARK.src}
        width={Math.round((height * MARK.width) / MARK.height)}
        height={height}
      />
      {image}
    </picture>
  );
}
