'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@/components/atoms/Icon/Icon';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';
import { cx } from '@/lib/utils/cx';
import styles from './RowArrows.module.css';

type RowArrowsProps = {
  /** The id of the row they move. It can be anywhere on the page. */
  rowId: string;
  /** What is in the row, e.g. "mentors". Names the buttons. */
  label: string;
};

/** Back and forward along a row wider than the screen. On phones people swipe instead. */
export function RowArrows({ rowId, label }: RowArrowsProps) {
  const [ends, setEnds] = useState({ first: true, last: false });
  useEffect(() => {
    const row = document.getElementById(rowId);
    if (!row) return;
    const look = () => {
      const first = row.scrollLeft < 8;
      const last = row.scrollLeft + row.clientWidth > row.scrollWidth - 8;
      setEnds((was) => (was.first === first && was.last === last ? was : { first, last }));
    };
    row.addEventListener('scroll', look, { passive: true });
    // It also looks once straight away.
    const resized = new ResizeObserver(look);
    resized.observe(row);
    return () => {
      row.removeEventListener('scroll', look);
      resized.disconnect();
    };
  }, [rowId]);

  const move = (way: 1 | -1) => {
    const row = document.getElementById(rowId);
    const [one, two] = row ? [...row.children] : [];
    if (!row || !one || !two) return;
    const card = two.getBoundingClientRect().left - one.getBoundingClientRect().left;
    const room = row.clientWidth - parseFloat(getComputedStyle(row).paddingInlineStart || '0');
    // Whole cards only, so none is passed without being seen.
    row.scrollBy({
      left: way * card * Math.max(1, Math.floor(room / card)),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <div className={styles.arrows}>
      {/* aria-disabled, not disabled: that would drop the keyboard's place at the last card. */}
      <button
        type="button"
        className={cx(styles.arrow, styles.back)}
        aria-label={`Previous ${label}`}
        aria-disabled={ends.first}
        onClick={() => move(-1)}
      >
        <Icon name="arrow_forward" size={22} />
      </button>
      <button
        type="button"
        className={styles.arrow}
        aria-label={`Next ${label}`}
        aria-disabled={ends.last}
        onClick={() => move(1)}
      >
        <Icon name="arrow_forward" size={22} />
      </button>
    </div>
  );
}
