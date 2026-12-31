'use client';

import { useId, useRef, useState } from 'react';
import { Button, type ButtonProps } from '@/components/atoms/Button/Button';
import { Dialog } from '@/components/molecules/Dialog/Dialog';
import type { RequestForm } from '@/content/requests';
import { SiteRequestForm } from './SiteRequestForm';

type RequestButtonProps = Pick<
  ButtonProps,
  'variant' | 'size' | 'icon' | 'iconPosition' | 'className' | 'children'
> & { form: RequestForm };

/** A button that opens one of our forms. Closed and opened again, it has what was typed. */
export function RequestButton({ form, ...button }: RequestButtonProps) {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  /** Nothing of the form is on the page until someone wants it, or once it was sent and closed. */
  const [wanted, setWanted] = useState(false);
  const sent = useRef(false);
  const close = () => {
    setOpen(false);
    if (sent.current) setWanted(false);
    sent.current = false;
  };
  return (
    <>
      <Button
        {...button}
        aria-haspopup="dialog"
        onClick={() => {
          setWanted(true);
          setOpen(true);
        }}
      />
      <Dialog open={open} onClose={close} titleId={titleId}>
        {wanted && (
          <SiteRequestForm
            form={form}
            titleId={titleId}
            onDone={close}
            onSentChange={(now) => {
              sent.current = now;
            }}
          />
        )}
      </Dialog>
    </>
  );
}
