'use client';

import { Button } from '@/components/atoms/Button/Button';
import { useCopyText } from '@/lib/utils/useCopyText';

type CopyButtonProps = {
  value: string;
  /** What it copies, for someone who cannot see it: "your invite link". */
  what: string;
};

const TEXT = { idle: 'Copy', copied: 'Copied', failed: 'Try again' };
const SPOKEN = { idle: '', copied: 'Copied', failed: "Couldn't copy. Select the text instead." };

export function CopyButton({ value, what }: CopyButtonProps) {
  const { state, copy } = useCopyText(2000);
  return (
    <>
      <Button
        size="sm"
        icon={state === 'copied' ? 'check' : 'content_copy'}
        iconPosition="leading"
        onClick={() => void copy(value)}
      >
        {/* The name starts with the words on the button, so voice control can press them. */}
        {TEXT[state]}{' '}
        <span className="sr-only">{state === 'failed' ? `to copy ${what}` : what}</span>
      </Button>
      <span role="status" className="sr-only">
        {SPOKEN[state]}
      </span>
    </>
  );
}
