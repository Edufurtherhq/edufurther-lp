import { pageAt } from '@/lib/links';
import { track, type AnalyticsEvents } from './events';

type Target = AnalyticsEvents['cta_clicked']['target'];

/**
 * Spread on any link or button that is a call to action. It is only a label, so a
 * link in a server component is counted without sending the component to the browser.
 */
export const cta = (id: string, target: Target) => ({
  'data-cta': id,
  'data-cta-target': target,
});

/** The same, for a link to a free tool. */
export const freeTool = (name: string) => ({ 'data-tool': name });

/** The same, for a question that opens. */
export const faqQuestion = (index: number) => ({ 'data-faq': index });

/** Counts every press of any of them, from one listener on the page. */
export function watchCtas(): () => void {
  const report = (event: MouseEvent) => {
    // The middle button opens a new tab. The right one only opens a menu.
    if (event.type === 'auxclick' && event.button !== 1) return;
    const pressed =
      event.target instanceof Element &&
      event.target.closest('[data-cta], [data-tool], [data-faq]');
    if (!pressed) return;
    const tool = pressed.getAttribute('data-tool');
    if (tool) return track('free_tool_clicked', { tool });
    const page = pageAt(window.location.pathname);
    if (!page) return;
    const question = pressed.getAttribute('data-faq');
    if (question) {
      // Still closed at this point, so this press opens it. The middle button does not.
      if (event.type === 'click' && !pressed.closest('details')?.open)
        track('faq_opened', { page, index: Number(question) });
      return;
    }
    track('cta_clicked', {
      page,
      cta: pressed.getAttribute('data-cta')!,
      target: pressed.getAttribute('data-cta-target') as Target,
    });
  };
  // Heard on the way down: by the time a link has worked, this may be the next page.
  document.addEventListener('click', report, true);
  document.addEventListener('auxclick', report, true);
  return () => {
    document.removeEventListener('click', report, true);
    document.removeEventListener('auxclick', report, true);
  };
}
