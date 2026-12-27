import { carryCampaign, readCampaign, withCampaign } from './campaign';

const tags = new URLSearchParams({ utm_source: 'news' });

describe('campaign tags', () => {
  it('reads the three tags and drops the rest', () => {
    const read = readCampaign(`?utm_source=news&email=a@b.c&utm_campaign=${'x'.repeat(300)}`);
    expect([...read.keys()]).toEqual(['utm_source', 'utm_campaign']);
    expect(read.get('utm_campaign')).toHaveLength(100);
  });

  it('adds them to the app only, and never over a tag already there', () => {
    const app = 'https://app.edufurther.org/signup?role=mentee';
    expect(withCampaign(app, tags)).toBe(`${app}&utm_source=news`);
    expect(withCampaign(`${app}&utm_source=own`, tags)).toBe(`${app}&utm_source=own`);
    expect(withCampaign('https://x.com/EduFurther', tags)).toBe('https://x.com/EduFurther');
    expect(withCampaign('/mentees', tags)).toBe('/mentees');
  });

  it('reaches a page opened in a new tab, and leaves a jump within the page alone', () => {
    const here = window.location.href;
    const other = new URL('/mentors', here).href;
    expect(withCampaign(other, tags)).toBe(`${other}?utm_source=news`);
    expect(withCampaign(`${here}#faq`, tags)).toBe(`${here}#faq`);
  });

  it('follows a visitor to another page, then lets go', () => {
    window.history.replaceState(null, '', '/?utm_source=news');
    const stop = carryCampaign();
    window.history.replaceState(null, '', '/mentees');
    document.body.innerHTML = '<a href="https://app.edufurther.org/login"><b>Log in</b></a>';
    const link = document.querySelector('a')!;
    link.addEventListener('click', (e) => e.preventDefault());
    link.querySelector('b')!.click();
    expect(link.href).toBe('https://app.edufurther.org/login?utm_source=news');

    stop();
    link.href = 'https://app.edufurther.org/login';
    link.click();
    expect(link.href).toBe('https://app.edufurther.org/login');
  });
});
