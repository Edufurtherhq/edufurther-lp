'use client';

import { useId, useRef, useState, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/components/atoms/Button/Button';
import { IconTile } from '@/components/atoms/IconTile/IconTile';
import { Input } from '@/components/atoms/Input/Input';
import { Notice } from '@/components/molecules/Notice/Notice';
import type { RequestForm } from '@/content/requests';
import { track } from '@/lib/analytics/events';
import { SmartLink } from '@/components/atoms/SmartLink/SmartLink';
import { LEGAL, support } from '@/lib/links';
import {
  answersFrom,
  checkField,
  checkRequest,
  dependsOn,
  isRequired,
  REQUESTS_PATH,
  TRAP,
  type Answers,
  type FieldErrors,
} from '@/lib/siteRequests';
import { cx } from '@/lib/utils/cx';
import { inTime } from '@/lib/utils/inTime';
import { Field } from './Field';
import styles from './SiteRequestForm.module.css';

const [PRIVACY_POLICY] = LEGAL;
/**
 * Longer than our server ever takes. The bot check waits in the browser for a script of its own,
 * and for good when something there has blocked it.
 */
const SEND_LIMIT_MS = 40_000;
type Phase = 'filling' | 'sending' | 'sent' | 'failed' | 'blocked' | 'too_many';
const FAILURES: Partial<Record<Phase, { say: string; email?: true }>> = {
  /** Something in the browser can stop every try, so there is another way to reach us. */
  failed: {
    say: 'We couldn’t send that. Check your connection and try again, or write to us at',
    email: true,
  },
  /** Taken for a robot. It may be a person. */
  blocked: {
    say: 'We couldn’t check that a person sent this. Please write to us instead at',
    email: true,
  },
  /** Trying again at once would only fail again. */
  too_many: { say: 'We can’t take another one just yet. Try again later.' },
};

type SiteRequestFormProps = {
  form: RequestForm;
  /** On its title, and on the one that takes its place once it is sent. */
  titleId?: string;
  /** Leaves it, once it is sent. Without one there is nowhere to go: it is part of a page. */
  onDone?: () => void;
  /** It was sent, or it is a new one again. */
  onSentChange?: (sent: boolean) => void;
};

const answersOf = (form: HTMLFormElement) => answersFrom(new FormData(form));

/** What our server found wrong. Empty when it did not say. */
async function errorsIn(response: Response): Promise<FieldErrors> {
  const body: { errors?: FieldErrors } | null = await response.json().catch(() => null);
  return body?.errors ?? {};
}

/**
 * One of our forms, from its first field to its thank you. What is typed stays through every
 * mistake and every failure.
 */
export function SiteRequestForm({
  form,
  titleId: givenId,
  onDone,
  onSentChange,
}: SiteRequestFormProps) {
  const { kind, title, lead, groups, promise, send, sent, writeTo } = form;
  const id = useId();
  const titleId = givenId ?? `${id}-title`;
  const ref = useRef<HTMLFormElement>(null);
  const [phase, setPhase] = useState<Phase>('filling');
  const failure = FAILURES[phase];
  const [errors, setErrors] = useState<FieldErrors>({});
  /** The last one sent, for what stays the same in the next. */
  const [last, setLast] = useState<Answers>({});

  /** Shows each mistake, then goes to the first: its message is there to be read by then. */
  function showErrors(found: FieldErrors) {
    flushSync(() => {
      setErrors(found);
      setPhase('filling');
    });
    const [first] =
      ref.current?.querySelectorAll<HTMLElement>(
        'input[aria-invalid], textarea[aria-invalid], [role="radiogroup"][aria-invalid] input',
      ) ?? [];
    first?.focus();
  }

  /** Another screen in the same place: the focus goes to its title, or to its first line. */
  function turnTo(next: 'filling' | 'sent') {
    flushSync(() => setPhase(next));
    onSentChange?.(next === 'sent');
    (document.getElementById(titleId) ?? ref.current?.querySelector('input'))?.focus();
  }

  function fail(why: 'failed' | 'blocked' | 'too_many' = 'failed') {
    flushSync(() => setPhase(why));
    ref.current?.scrollIntoView({ block: 'start' });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (phase === 'sending') return;
    const answers = answersOf(event.currentTarget);
    const found = checkRequest(kind, answers);
    if (Object.keys(found).length > 0) return showErrors(found);
    setErrors({});
    setPhase('sending');
    try {
      const sending = fetch(REQUESTS_PATH, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...answers, kind }),
        // Or one given up on could still go, and the next try would send it twice.
        signal: AbortSignal.timeout(SEND_LIMIT_MS),
      });
      const response = await inTime(sending, SEND_LIMIT_MS);
      if (response.ok) {
        track('site_request_submitted', { kind });
        setLast(answers);
        return turnTo('sent');
      }
      if (response.status === 429) return fail('too_many');
      if (response.status === 403) return fail('blocked');
      const refused = response.status === 422 ? await errorsIn(response) : {};
      if (Object.keys(refused).length > 0) return showErrors(refused);
      fail();
    } catch {
      fail();
    }
  }

  /** On the way out of a field, and while a mistake it can put right is showing. */
  function check(name: string, leaving: boolean) {
    const answers = answersOf(ref.current!);
    const shown = Object.keys(errors).filter((one) => dependsOn(kind, one, name));
    const names = leaving && answers[name]?.trim() ? [...shown, name] : shown;
    if (names.length === 0) return;
    setErrors((before) => {
      const after = { ...before };
      for (const one of names) {
        const wrong = checkField(kind, one, answers);
        if (wrong) after[one] = wrong;
        else delete after[one];
      }
      return after;
    });
  }

  if (phase === 'sent')
    return (
      <div className={styles.sent}>
        <IconTile name="check" size={72} iconSize={40} round className={styles.tick} />
        <h2 id={titleId} tabIndex={-1} className={styles.title}>
          {sent.title}
        </h2>
        <p>{sent.body}</p>
        <div className="button-row">
          {sent.again && (
            <Button
              size="pill"
              variant={onDone ? 'primary' : 'secondary-outlined'}
              onClick={() => turnTo('filling')}
            >
              {sent.again}
            </Button>
          )}
          {onDone && (
            <Button
              size="pill"
              variant={sent.again ? 'secondary-outlined' : 'primary'}
              onClick={onDone}
            >
              Done
            </Button>
          )}
        </div>
      </div>
    );

  return (
    <form
      ref={ref}
      noValidate
      onSubmit={onSubmit}
      className={cx(styles.form, !onDone && styles.onPage)}
    >
      <div>
        {title && (
          <h2 id={titleId} tabIndex={-1} className={styles.title}>
            {title}
          </h2>
        )}
        {lead && <p className={styles.lead}>{lead}</p>}
        <div className={styles.notice}>
          <Notice tone="danger">
            {failure && (
              <>
                {failure.say}
                {failure.email && (
                  <>
                    {' '}
                    <SmartLink href={support(writeTo.draft, writeTo.address)}>
                      {writeTo.address}
                    </SmartLink>
                    .
                  </>
                )}
              </>
            )}
          </Notice>
        </div>
      </div>
      {groups.map(({ title: name, note, boxed, joined, fields }, i) => (
        <div
          key={i}
          role={name ? 'group' : undefined}
          aria-labelledby={name ? `${id}-${i}` : undefined}
          className={cx(styles.group, boxed && styles.boxed, joined && styles.joined)}
        >
          {name && (
            <p id={`${id}-${i}`} className={styles.name}>
              <b>{name}</b> {note}
            </p>
          )}
          {fields.map((field) => (
            <Field
              key={field.name}
              field={field}
              error={errors[field.name]}
              startsAs={field.stays ? last[field.name] : undefined}
              required={isRequired(kind, field.name)}
              onLeave={() => check(field.name, true)}
              onChange={() => check(field.name, false)}
            />
          ))}
        </div>
      ))}
      <div hidden>
        <Input name={TRAP} tabIndex={-1} autoComplete="off" aria-label="Leave this empty" />
      </div>
      <div className={styles.foot}>
        <p className={styles.promise}>
          {promise} {/* A new tab, or what is typed would be lost. */}
          <SmartLink href={PRIVACY_POLICY.href} newTab>
            {PRIVACY_POLICY.label}
          </SmartLink>
        </p>
        <Button
          type="submit"
          size="pill"
          fullWidth={!onDone}
          icon={onDone ? undefined : 'arrow_forward'}
          busy={phase === 'sending'}
        >
          {phase === 'sending' ? 'Sending…' : send}
        </Button>
      </div>
    </form>
  );
}
