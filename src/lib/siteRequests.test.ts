import { checkField, checkRequest, refusedFields, requestBody } from './siteRequests';

const nomination = {
  nominator_name: ' Amaka Example ',
  nominator_email: 'amaka@example.com',
  nominee_name: 'Kofi Example',
  nominee_email: 'kofi@example.com',
  nominee_linkedin: '',
  nominee_school: '  ',
  nominee_agreed: 'no',
};

describe('checkRequest', () => {
  it('takes a nomination with one way to reach them', () => {
    expect(checkRequest('nomination', nomination)).toEqual({});
    const byLinkedIn = {
      ...nomination,
      nominee_email: '',
      nominee_linkedin: 'www.linkedin.com/in/kofi-example/',
    };
    expect(checkRequest('nomination', byLinkedIn)).toEqual({});
  });

  it('asks for one way to reach them, on the first of the two', () => {
    expect(checkRequest('nomination', { ...nomination, nominee_email: ' ' })).toEqual({
      nominee_email: 'Add their email or LinkedIn',
    });
  });

  it('names everything missing, in the order of the form', () => {
    expect(Object.keys(checkRequest('nomination', {}))).toEqual([
      'nominator_name',
      'nominator_email',
      'nominee_name',
      'nominee_email',
      'nominee_agreed',
    ]);
  });

  it('needs no reason for paid sessions', () => {
    expect(checkRequest('paid_interest', { name: 'Amaka', email: 'a@example.com' })).toEqual({});
  });
});

describe('checkField', () => {
  it.each(['amaka', 'amaka@example', 'a b@example.com'])('refuses %s as an email', (value) => {
    expect(checkField('paid_interest', 'email', { email: value })).toBe(
      'Enter an email like name@example.com',
    );
  });

  it.each(['https://example.com/in/kofi', 'linkedin.com/company/x', 'linkedin.com.evil.test/in/x'])(
    'refuses %s as a LinkedIn profile',
    (value) => {
      expect(checkField('nomination', 'nominee_linkedin', { nominee_linkedin: value })).toMatch(
        /^Enter a link/,
      );
    },
  );

  it('takes only a kind of partnership we offer', () => {
    const kind = (value: string) =>
      checkField('partner', 'partnership_kind', { partnership_kind: value });
    expect(kind('university')).toBeNull();
    expect(kind('anything')).toBe('Choose one');
  });

  it.each([
    ['N8zP62wDG3aTM483Qw9a4ueK4xASN3VKZzVlJt3aB2Bw61vSHCVEsQx', false],
    ['scholarship  partnership', false],
    ['Share our scholarship', true],
    ['我们想与贵组织合作为学生提供奖学金信息。', true],
    ['Une bourse à partager\navec vos étudiants', true],
  ])('asks for a sentence of a partner: %s', (message, takes) => {
    const says = checkField('partner', 'message', { message });
    expect(says).toBe(takes ? null : 'Tell us a little more, in a sentence or two');
  });

  it.each([
    [501, 'Remove 1 character to fit'],
    [509, 'Remove 9 characters to fit'],
  ])('at %i characters says how many to cut', (length, says) => {
    expect(checkField('paid_interest', 'reason', { reason: 'x'.repeat(length) })).toBe(says);
  });
});

it('sends known fields only, trimmed, with nothing empty', () => {
  expect(requestBody('nomination', { ...nomination, website: '', is_admin: 'yes' })).toEqual({
    kind: 'nomination',
    nominator_name: 'Amaka Example',
    nominator_email: 'amaka@example.com',
    nominee_name: 'Kofi Example',
    nominee_email: 'kofi@example.com',
    nominee_agreed: false,
  });
});

it('explains a refusal only for a field the form has', () => {
  expect(refusedFields('nomination', ['nominee_agreed'])).toEqual({ nominee_agreed: 'Choose one' });
  expect(refusedFields('paid_interest', ['email', 'name', 'constructor', 'kind'])).toEqual({
    email: 'Enter an email like name@example.com',
    name: 'Check this and try again',
  });
});
