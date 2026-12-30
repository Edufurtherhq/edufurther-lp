import type { CaptureResult, PostHog } from 'posthog-js/dist/module.slim';
import { beforeSend, posthogConfig, scrubUrl, wrap } from './posthogSetup';

const here = window.location.origin;

describe('what leaves the browser', () => {
  it('keeps our pages by path, other sites by name, and drops the rest', () => {
    expect(scrubUrl(`${here}/mentees?email=a@b.c#faq`)).toBe(`${here}/mentees`);
    expect(scrubUrl(`${here}/reset/secret-token`)).toBe(`${here}/(other)`);
    expect(scrubUrl('/privacy')).toBe('/privacy');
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

  it('masks every parameter but the campaign tags on the device too', () => {
    window.history.replaceState(null, '', '/?utm_source=x&email=a@b.c');
    expect(posthogConfig().custom_personal_data_properties).toEqual(['email']);
    window.history.replaceState(null, '', '/');
  });

  it('finds an address nested in a property, and drops search text', () => {
    const inner = { $current_url: `${here}/?email=a@b.c`, value: 12, entries: [{ name: 'x' }] };
    const sent = beforeSend({
      event: '$pageleave',
      properties: { $nested: inner, at: null, $session_entry_ph_keyword: 'secret words' },
    } as unknown as CaptureResult);
    expect(sent?.properties).toEqual({
      $nested: { ...inner, $current_url: `${here}/` },
      at: null,
    });
  });
});

describe('the answer', () => {
  const fake = (first: string) => {
    let status = first;
    const calls: string[] = [];
    const log = (name: string) => () => void calls.push(name);
    const posthog = {
      get_explicit_consent_status: () => status,
      capture: vi.fn(),
      opt_in_capturing: () => {
        status = 'granted';
        calls.push('in');
      },
      clear_opt_in_out_capturing: () => {
        status = 'pending';
        calls.push('forget');
      },
      opt_out_capturing: log('out'),
      register_for_session: vi.fn(),
      reset: log('reset'),
      persistence: { remove: log('clear') },
      sessionPersistence: { remove: log('clear session') },
    };
    const otherTab = (next: string) => {
      status = next;
    };
    return { calls, posthog, otherTab, vendor: wrap(posthog as unknown as PostHog) };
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
    expect(calls.slice(1)).toEqual(['reset', 'out', 'forget', 'clear', 'clear session']);
  });

  it('undoes a yes from another tab, and a no another tab has already cleared', () => {
    const yesElsewhere = fake('pending');
    yesElsewhere.otherTab('granted');
    yesElsewhere.vendor.setGranted(false);
    expect(yesElsewhere.calls).toContain('out');

    const noElsewhere = fake('granted');
    noElsewhere.otherTab('pending');
    noElsewhere.vendor.setGranted(false);
    expect(noElsewhere.calls).toContain('out');
  });

  it('still knows the campaign after a yes', () => {
    window.history.replaceState(null, '', '/?utm_source=news&email=a@b.c');
    const { posthog, vendor } = fake('pending');
    window.history.replaceState(null, '', '/');
    vendor.setGranted(true);
    expect(posthog.register_for_session).toHaveBeenCalledWith({ utm_source: 'news' });
  });

  it('records a held event where and when it happened', () => {
    const { posthog, vendor } = fake('pending');
    const page = { $current_url: `${here}/`, $pathname: '/' };
    const at = new Date(0);
    vendor.send('landing_viewed', { page: 'home' }, { page, at });
    expect(posthog.capture).toHaveBeenCalledWith(
      'landing_viewed',
      { page: 'home', ...page },
      { timestamp: at },
    );
    vendor.send('$pageview', {});
    expect(posthog.capture).toHaveBeenLastCalledWith('$pageview', {});
  });

  it('clears a yes from an earlier visit that was taken back in the app', () => {
    const { calls, vendor } = fake('granted');
    vendor.setGranted(false);
    expect(calls).toContain('clear');
  });
});
