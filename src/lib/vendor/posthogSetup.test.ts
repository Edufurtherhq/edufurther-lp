import type { CaptureResult, PostHog } from 'posthog-js/dist/module.slim';
import { beforeSend, scrubUrl, wrap } from './posthogSetup';

const here = window.location.origin;

describe('what leaves the browser', () => {
  it('keeps our pages by path, other sites by name, and drops the rest', () => {
    expect(scrubUrl(`${here}/mentees?email=a@b.c#faq`)).toBe(`${here}/mentees`);
    expect(scrubUrl(`${here}/reset/secret-token`)).toBe(`${here}/(other)`);
    expect(scrubUrl('https://mail.example.com/inbox/42?q=x')).toBe('https://mail.example.com');
    expect(scrubUrl('$direct')).toBe('$direct');
  });

  it('cleans every address on an event, person properties included', () => {
    const url = `${here}/partners?token=x`;
    const sent = beforeSend({
      event: '$pageview',
      properties: { $current_url: url, $session_entry_url: url, page: 'partner' },
      $set_once: { $initial_referrer: 'https://x.com/someone/status/1' },
    } as unknown as CaptureResult);
    expect(sent?.properties).toEqual({
      $current_url: `${here}/partners`,
      $session_entry_url: `${here}/partners`,
      page: 'partner',
    });
    expect(sent?.$set_once).toEqual({ $initial_referrer: 'https://x.com' });
    expect(beforeSend(null)).toBeNull();
  });

  it('finds an address nested in a property', () => {
    const inner = { $current_url: `${here}/?email=a@b.c`, value: 12, entries: [{ name: 'x' }] };
    const sent = beforeSend({
      event: '$pageleave',
      properties: { $nested: inner, at: null },
    } as unknown as CaptureResult);
    expect(sent?.properties).toEqual({
      $nested: { ...inner, $current_url: `${here}/` },
      at: null,
    });
  });
});

describe('the answer', () => {
  const fake = (status: string) => {
    const calls: string[] = [];
    const log = (name: string) => () => void calls.push(name);
    const posthog = {
      get_explicit_consent_status: () => status,
      capture: log('capture'),
      opt_in_capturing: log('in'),
      opt_out_capturing: log('out'),
      reset: log('reset'),
      persistence: { remove: log('clear') },
      sessionPersistence: { remove: log('clear session') },
    };
    return { calls, vendor: wrap(posthog as unknown as PostHog) };
  };

  it('writes nothing for a no that follows no answer', () => {
    const { calls, vendor } = fake('pending');
    vendor.setGranted(false);
    expect(calls).toEqual([]);
  });

  it('turns on at a yes, and clears the device when it is taken back', () => {
    const { calls, vendor } = fake('pending');
    vendor.setGranted(true);
    vendor.setGranted(true);
    expect(calls).toEqual(['in']);
    sessionStorage.setItem('ph_x_window_id', '1');
    vendor.setGranted(false);
    expect(sessionStorage).toHaveLength(0);
    expect(calls.slice(1)).toEqual(['reset', 'out', 'clear', 'clear session']);
  });

  it('clears a yes from an earlier visit that was taken back in the app', () => {
    const { calls, vendor } = fake('granted');
    vendor.setGranted(false);
    expect(calls).toContain('clear');
  });
});
