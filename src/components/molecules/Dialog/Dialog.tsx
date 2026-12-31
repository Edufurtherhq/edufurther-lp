'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { IconButton } from '@/components/atoms/IconButton/IconButton';
import styles from './Dialog.module.css';

type DialogProps = {
  open: boolean;
  onClose: () => void;
  /** The id of its title, which has the focus as it opens. Give that tabIndex -1. */
  titleId: string;
  children: ReactNode;
};

/**
 * Asks for something over the page. The browser keeps the focus inside, closes it on Escape
 * and gives the focus back to what opened it.
 */
export function Dialog({ open, onClose, titleId, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  /** A press that began outside: letting go there after selecting text inside is not one. */
  const outside = useRef(false);

  useEffect(() => {
    const dialog = ref.current!;
    if (!open) return dialog.close();
    if (!dialog.open) dialog.showModal();
    document.getElementById(titleId)?.focus();
  }, [open, titleId]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={styles.dialog}
      onClose={onClose}
      onPointerDown={(event) => {
        outside.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (outside.current && event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.panel}>
        <IconButton icon="close" label="Close" className={styles.close} onClick={onClose} />
        {children}
      </div>
    </dialog>
  );
}
