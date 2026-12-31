import { fireEvent, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { forgetConsent, storeConsent } from '@/test/consent';
import { mockDialog, playing } from '@/test/dialog';

let leaving: ReturnType<typeof playing> | null;
/** The title's own animation, waiting behind the opening. */
let waiting: ReturnType<typeof playing>;

beforeEach(() => {
  leaving = playing(1000, 3500);
  waiting = playing(1000, 4200);
  mockDialog((element) => {
    if (element.tagName === 'DIALOG') return leaving ? [leaving] : [];
    return element.tagName === 'SECTION' ? [waiting] : [];
  });
});
afterEach(() => {
  vi.restoreAllMocks();
  sessionStorage.clear();
  window.location.hash = '';
  forgetConsent();
});

/** A new visit: it remembers in the module that it has played. */
async function arrive() {
  vi.resetModules();
  const { MenteeIntro } = await import('./MenteeIntro');
  const { container, unmount } = render(
    <>
      <MenteeIntro />
      <section>
        <h1 tabIndex={-1}>Talk to someone</h1>
      </section>
    </>,
  );
  return { MenteeIntro, unmount, dialog: container.querySelector('dialog')! };
}
/** jsdom has no AnimationEvent. */
const animation = (on: Element, name: 'Start' | 'End') =>
  fireEvent(on, new Event(`webkitAnimation${name}`, { bubbles: true }));

const closeFromOutside = () => {
  const dialog = document.querySelector('dialog')!;
  fireEvent(dialog, new Event('cancel'));
  dialog.close();
};

describe('MenteeIntro', () => {
  it('covers the page for someone arriving, then hands them its title', async () => {
    const { dialog } = await arrive();
    expect(dialog).toHaveAttribute('data-intro', 'play');
    expect(dialog.open).toBe(true);
    expect(dialog).toHaveTextContent(
      /What if someone could help you.* get into grad school abroad\?/,
    );

    animation(screen.getByText('school abroad?'), 'Start');
    expect(dialog.open).toBe(true);
    animation(dialog, 'Start');
    expect(dialog.open).toBe(false);
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus();
    animation(dialog, 'End');
    expect(dialog).toHaveAttribute('data-intro', 'over');
  });

  it.each([
    ['its button', () => fireEvent.click(screen.getByRole('button', { name: 'Skip intro' }))],
    ['any key', () => fireEvent.keyDown(window, { key: 'a' })],
    ['a scroll', () => fireEvent.wheel(window)],
    ['a touch', () => fireEvent.touchStart(window)],
    // Escape, or the back button on a phone: the browser closes the dialog itself.
    ['the browser', () => closeFromOutside()],
  ])('is skipped by %s, and the title comes sooner', async (how, act) => {
    const { dialog } = await arrive();
    act();
    act();
    expect(dialog.hasAttribute('data-keyed')).toBe(how === 'any key');
    // 1 s of 3.5 had gone. Both jump the same way, so the title still waits for it to clear.
    expect([leaving, waiting].map((a) => a!.currentTime)).toEqual([3500, 3500]);
    animation(dialog, 'Start');
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus();
  });

  it('leaves a link to one part of the page alone', async () => {
    window.location.hash = '#faq';
    expect((await arrive()).dialog).toHaveAttribute('data-intro', 'no');
  });

  it('plays once a visit, kept on the device only after a yes to cookies', async () => {
    const first = await arrive();
    expect(sessionStorage).toHaveLength(0);
    first.unmount();
    const again = render(<first.MenteeIntro />);
    expect(again.container.querySelector('dialog')).toHaveAttribute('data-intro', 'no');
    again.unmount();

    sessionStorage.setItem('ef_intro', '1');
    storeConsent('accept');
    expect((await arrive()).dialog).toHaveAttribute('data-intro', 'no');
  });

  it('never takes the page back when scripts arrive late', async () => {
    leaving = playing(3600, 3500);
    const late = await arrive();
    expect(late.dialog.open).toBe(false);
    late.unmount();
    leaving = playing(4800, 3500, 'finished');
    expect((await arrive()).dialog).toHaveAttribute('data-intro', 'over');
  });

  it('is not there where nothing may animate, for it would never leave', async () => {
    leaving = null;
    const { dialog } = await arrive();
    expect(dialog).toHaveAttribute('data-intro', 'over');
    expect(dialog.open).toBe(false);
  });

  it('starts before the first paint, from a script in the page', async () => {
    const { MenteeIntro } = await arrive();
    const html = renderToString(<MenteeIntro />);
    expect(html).toContain("(document.currentScript.parentElement,'ef_intro')</script>");
  });
});
