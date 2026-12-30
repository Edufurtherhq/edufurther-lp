import { explore, faq, login, mentorProfile, partnerForm, signup, support } from './links';

describe('links', () => {
  it('sends each role to its own sign-up', () => {
    expect(signup('mentor')).toBe('https://app.edufurther.org/signup?role=mentor');
    expect(login()).toBe('https://app.edufurther.org/login');
    expect(partnerForm()).toBe('/partners#form');
  });

  it('opens the app already searched, and leaves out what was not asked', () => {
    expect(explore({ q: '  ', country: '' })).toBe('https://app.edufurther.org/explore');
    expect(explore({ q: ' law & visas ', country: 'GB' })).toBe(
      'https://app.edufurther.org/explore?q=law+%26+visas&country=GB',
    );
  });

  it('starts an email with its subject and lines intact', () => {
    expect(support({ subject: 'Q & A', body: 'Hi,\n\nWe + you' })).toBe(
      'mailto:support@edufurther.org?subject=Q%20%26%20A&body=Hi%2C%0D%0A%0D%0AWe%20%2B%20you',
    );
  });

  it('keeps a handle in its place', () => {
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
