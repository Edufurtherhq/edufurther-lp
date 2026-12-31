import { startIntro } from './startIntro';

const intro = (arrival: string) => {
  vi.spyOn(performance, 'getEntriesByType').mockReturnValue([
    { type: arrival },
  ] as unknown as PerformanceEntryList);
  const dialog = document.createElement('dialog');
  startIntro(dialog, 'ef_intro');
  return dialog.dataset.intro;
};

afterEach(() => {
  vi.restoreAllMocks();
  sessionStorage.clear();
  window.location.hash = '';
});

it('plays for someone arriving, not for a refresh or a trip back', () => {
  expect(['navigate', 'reload', 'back_forward'].map(intro)).toEqual(['play', 'no', 'no']);
});

it('does not play twice in a visit, or over a link to one part of the page', () => {
  sessionStorage.setItem('ef_intro', '1');
  expect(intro('navigate')).toBe('no');
  sessionStorage.clear();
  window.location.hash = '#faq';
  expect(intro('navigate')).toBe('no');
});

it('plays when storage is blocked', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('blocked');
  });
  expect(intro('navigate')).toBe('play');
});
