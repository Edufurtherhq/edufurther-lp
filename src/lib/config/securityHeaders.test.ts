import { securityHeaders } from './securityHeaders';

const APP = 'https://app.example.com';
const valueOf = (key: string, opts: { dev: boolean; indexable: boolean }) =>
  securityHeaders({ ...opts, app: APP }).find((h) => h.key === key)?.value;

describe('securityHeaders', () => {
  it('sends noindex unless the site may be listed', () => {
    expect(valueOf('X-Robots-Tag', { dev: false, indexable: false })).toBe('noindex, nofollow');
    expect(valueOf('X-Robots-Tag', { dev: false, indexable: true })).toBeUndefined();
  });

  it('allows eval in development only', () => {
    const csp = (dev: boolean) => valueOf('Content-Security-Policy', { dev, indexable: true });
    expect(csp(true)).toContain("'unsafe-eval'");
    expect(csp(false)).not.toContain("'unsafe-eval'");
  });

  it('lets a form go to this site or the app, and nowhere else', () => {
    expect(valueOf('Content-Security-Policy', { dev: false, indexable: true })).toContain(
      `form-action 'self' ${APP};`,
    );
  });

  it('refuses to be framed', () => {
    expect(valueOf('Content-Security-Policy', { dev: false, indexable: true })).toContain(
      "frame-ancestors 'none'",
    );
  });
});
