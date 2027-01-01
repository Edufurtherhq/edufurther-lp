'use client';

import { Button } from '@/components/atoms/Button/Button';
import { useCopyText } from '@/lib/utils/useCopyText';
import styles from './CopyButton.module.css';

type CopyButtonProps = {
  value: string;
  /** What it copies, for someone who cannot see it: "your invite link". */
  what: string;
};

const TEXT = { idle: 'Copy', copied: 'Copied', failed: 'Try again' };

/** The value should be on the page as text too: some in-app browsers cannot copy at all. */
export function CopyButton({ value, what }: CopyButtonProps) {
  const { state, copy } = useCopyText(2000);
  return (
    <span className={styles.wrap} data-failed={state === 'failed' || undefined}>
      <Button
        size="sm"
        variant={state === 'copied' ? 'done' : 'quiet'}
        icon={state === 'copied' ? 'check' : 'content_copy'}
        iconPosition="leading"
        onClick={() => void copy(value)}
      >
        {/* The name starts with the words on the button, so voice control can press them. */}
        {TEXT[state]}{' '}
        <span className="sr-only">{state === 'failed' ? `to copy ${what}` : what}</span>
      </Button>
      <span role="status" className={state === 'failed' ? styles.failed : 'sr-only'}>
        {state === 'copied' && 'Copied'}
        {state === 'failed' && "Couldn't copy. Select the text instead."}
      </span>
    </span>
  );
}
