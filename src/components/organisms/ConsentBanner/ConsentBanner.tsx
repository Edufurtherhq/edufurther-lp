'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { Icon } from '@/components/atoms/Icon/Icon';
import { CONSENT_COPY as C } from '@/content/consent';
import type { ConsentMethod } from '@/lib/analytics/consent';
import { PRIVACY } from '@/lib/links';
import { cx } from '@/lib/utils/cx';
import styles from './ConsentBanner.module.css';

type ConsentBannerProps = {
  onAnswer: (method: ConsentMethod) => void;
  /** Opened from the footer: focus follows. On a first visit it stays where it is. */
  takeFocus?: boolean;
};

/**
 * The app's banner. A region and not a dialog: it traps nothing and the page
 * works under it. Yes and no are the same size, side by side. Escape does
 * nothing, so no key refuses by surprise.
 */
export function ConsentBanner({ onAnswer, takeFocus }: ConsentBannerProps) {
  const id = useId();
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  // The page can always scroll its last line above the card.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (takeFocus) el.focus();
    const root = document.documentElement;
    const measure = () => root.style.setProperty('--consent-h', `${el.offsetHeight + 32}px`);
    measure();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(el);
    return () => {
      observer?.disconnect();
      root.style.removeProperty('--consent-h');
    };
  }, [takeFocus]);

  return (
    <section ref={ref} tabIndex={-1} className={styles.banner} aria-labelledby={`${id}-title`}>
      <button
        type="button"
        className={styles.close}
        aria-label={C.close}
        onClick={() => onAnswer('close')}
      >
        <Icon name="close" size={20} />
      </button>
      <p className={styles.lead}>
        <span id={`${id}-title`} className={styles.title}>
          {C.short}
        </span>{' '}
        <span className={styles.links}>
          <button
            type="button"
            className={styles.link}
            aria-expanded={open}
            aria-controls={`${id}-more`}
            onClick={() => setOpen(!open)}
          >
            {open ? C.less : C.more}
          </button>
          <span aria-hidden="true">·</span>
          <Link href={PRIVACY} className={styles.link}>
            {C.privacy}
          </Link>
        </span>
      </p>
      <p id={`${id}-more`} hidden={!open}>
        {C.body}
      </p>
      <div className={cx('button-row', styles.actions)}>
        <Button variant="secondary-outlined" size="sm" onClick={() => onAnswer('decline')}>
          {C.decline}
        </Button>
        <Button size="sm" onClick={() => onAnswer('accept')}>
          {C.accept}
        </Button>
      </div>
    </section>
  );
}
