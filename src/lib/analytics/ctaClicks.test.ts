import { cta, faqQuestion, freeTool, watchCtas } from './ctaClicks';
import { connect, resetEventsForTests } from './events';

let stop: () => void;
const send = vi.fn();
beforeEach(() => {
  connect(send);
  stop = watchCtas();
  window.history.replaceState(null, '', '/mentees');
  const label = Object.entries(cta('hero_find_mentor', 'explore'))
    .map(([name, value]) => `${name}="${value}"`)
    .join(' ');
  document.body.innerHTML = `<a href="#a" ${label}><span>Find</span></a><a href="#b">Other</a>`;
});
afterEach(() => {
  stop();
  resetEventsForTests();
  send.mockClear();
});

const press = (selector: string, type = 'click', button = 0) =>
  document.querySelector(selector)!.dispatchEvent(new MouseEvent(type, { bubbles: true, button }));

it('counts a press on anything inside a labelled link, with the page it was on', () => {
  press('span');
  expect(send.mock.calls).toEqual([
    ['cta_clicked', { page: 'mentee', cta: 'hero_find_mentor', target: 'explore' }],
  ]);
});

it('counts a free tool by its name', () => {
  const link = document.querySelector('a[href="#b"]')!;
  Object.entries(freeTool('Fundable')).forEach(([name, value]) => link.setAttribute(name, value));
  press('a[href="#b"]');
  expect(send.mock.calls).toEqual([['free_tool_clicked', { tool: 'Fundable' }]]);
});

it('counts the middle button, and not the right one', () => {
  press('span', 'auxclick', 2);
  expect(send).not.toHaveBeenCalled();
  press('span', 'auxclick', 1);
  expect(send).toHaveBeenCalledTimes(1);
});

it('counts a question as it opens, and not as it closes', () => {
  const [[name, value]] = Object.entries(faqQuestion(2)) as [[string, number]];
  document.body.innerHTML = `<details><summary ${name}="${value}">Free?</summary></details>`;
  press('summary', 'auxclick', 1);
  expect(send).not.toHaveBeenCalled();
  press('summary');
  document.querySelector('details')!.open = true;
  press('summary');
  expect(send.mock.calls).toEqual([['faq_opened', { page: 'mentee', index: 2 }]]);
});

it('leaves every other link alone, and stops when told', () => {
  press('a[href="#b"]');
  stop();
  press('span');
  expect(send).not.toHaveBeenCalled();
});
