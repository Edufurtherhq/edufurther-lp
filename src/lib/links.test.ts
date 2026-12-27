import { faq, login, partnerForm, signup } from './links';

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
