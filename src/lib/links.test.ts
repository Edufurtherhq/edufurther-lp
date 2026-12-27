import { faq, login, partnerForm, signup } from './links';
import { appUrl } from './config/publicEnv';

describe('links', () => {
  it('sends each role to its own sign-up', () => {
    expect(signup('mentor')).toBe('https://app.edufurther.org/signup?role=mentor');
    expect(login()).toBe('https://app.edufurther.org/login');
    expect(partnerForm()).toBe('/partners#form');
  });

  it('keeps FAQ on a page that has one', () => {
    expect(faq('mentor')).toBe('#faq');
    expect(faq('home')).toBe('/mentees#faq');
    expect(faq('partner')).toBe('/mentees#faq');
  });
});

describe('appUrl', () => {
  it('takes only an https address, or localhost', () => {
    expect(appUrl('https://staging.example.com/path')).toBe('https://staging.example.com');
    expect(appUrl('http://localhost:3001')).toBe('http://localhost:3001');
    expect(() => appUrl('http://example.com')).toThrow('https');
  });
});
