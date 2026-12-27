import { CONSENT_VERSION, cookieDomain, parseConsent, readConsent, writeConsent } from './consent';

describe('the shared consent cookie', () => {
  it("reads what the app writes, and only for today's text", () => {
    expect(parseConsent(`${CONSENT_VERSION}.1.1766800000000.settings`)).toEqual({ granted: true });
    expect(parseConsent(`${CONSENT_VERSION}.0.1766800000`)).toEqual({ granted: false });
    expect(parseConsent('2026-11-12.1.1766800000000.accept')).toBeNull();
    for (const bad of [undefined, '', 'yes', `${CONSENT_VERSION}.2.1`]) {
      expect(parseConsent(bad)).toBeNull();
    }
  });

  it("writes the app's format, and reads it back", () => {
    const set = vi.spyOn(document, 'cookie', 'set');
    expect(writeConsent('close', 1766800000000)).toEqual({ granted: false });
    expect(set).toHaveBeenCalledWith(
      `ef_consent=${CONSENT_VERSION}.0.1766800000000.close; Path=/; Max-Age=31536000; SameSite=Lax`,
    );
    expect(readConsent()).toEqual({ granted: false });
    writeConsent('accept');
    expect(readConsent()).toEqual({ granted: true });
  });

  it('is shared on the real domain only', () => {
    expect(cookieDomain('edufurther.org')).toBe('.edufurther.org');
    expect(cookieDomain('app.edufurther.org')).toBe('.edufurther.org');
    expect(cookieDomain('notedufurther.org')).toBeNull();
    expect(cookieDomain('edufurther-lp.vercel.app')).toBeNull();
  });
});
