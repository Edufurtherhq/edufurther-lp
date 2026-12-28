import { explore, faq, login, mentorProfile, partnerForm, signup } from './links';

describe('links', () => {
  it('sends each role to its own sign-up', () => {
    expect(signup('mentor')).toBe('https://app.edufurther.org/signup?role=mentor');
    expect(login()).toBe('https://app.edufurther.org/login');
    expect(partnerForm()).toBe('/partners#form');
  });

  it('opens the app already searched, with nothing a visitor typed able to leave its place', () => {
    expect(explore()).toBe('https://app.edufurther.org/explore');
    expect(explore({ q: ' law & visas ', country: 'GB' })).toBe(
      'https://app.edufurther.org/explore?q=law+%26+visas&country=GB',
    );
    expect(mentorProfile('../login?x=1')).toBe(
      'https://app.edufurther.org/mentors/..%2Flogin%3Fx%3D1',
    );
  });

  it('keeps FAQ on a page that has one', () => {
    expect(faq('mentor')).toBe('#faq');
    expect(faq('home')).toBe('/mentees#faq');
    expect(faq('partner')).toBe('/mentees#faq');
  });
});
