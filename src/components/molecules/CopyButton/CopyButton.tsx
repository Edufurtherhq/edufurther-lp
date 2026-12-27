'use client';

import { Button } from '@/components/atoms/Button/Button';
import { useCopyText } from '@/lib/utils/useCopyText';

type CopyButtonProps = {
  value: string;
  /** What it copies, for someone who cannot see it: "Copy your invite link". */
  label: string;
};

const TEXT = { idle: 'Copy', copied: 'Copied', failed: 'Try again' };
const SPOKEN = { idle: '', copied: 'Copied', failed: "Couldn't copy. Select the text instead." };

export function CopyButton({ value, label }: CopyButtonProps) {
  const { state, copy } = useCopyText(2000);
  return (
    <>
      <Button
        size="sm"
        icon={state === 'copied' ? 'check' : 'content_copy'}
        iconPosition="leading"
        aria-label={label}
        onClick={() => void copy(value)}
      >
        {TEXT[state]}
      </Button>
      <span role="status" className="sr-only">
        {SPOKEN[state]}
      </span>
    </>
  );
}
