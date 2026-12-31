import { screen, within } from '@testing-library/react';
import { readMentors, readReviews, readSchools, readStats, readStories } from '@/lib/backend';
import { mockDialog } from './dialog';
import { mockIntersection, mockReducedMotion, mockResize } from './intersection';
import { mentors, reviews, schools, siteStats, stories } from './people';

/** What every page test needs. The test itself calls vi.mock('@/lib/backend'). */

/** Before each test: what jsdom lacks and a page asks for. */
export function mockBrowser() {
  mockDialog();
  mockIntersection();
  mockReducedMotion(false);
  mockResize();
}

/** Everything can be read, or nothing can. */
export function mockBackend(answers: boolean) {
  vi.mocked(readStats).mockResolvedValue(answers ? siteStats : null);
  vi.mocked(readMentors).mockResolvedValue(answers ? mentors : []);
  vi.mocked(readStories).mockResolvedValue(answers ? [...stories] : []);
  vi.mocked(readSchools).mockResolvedValue(answers ? schools : []);
  vi.mocked(readReviews).mockResolvedValue(answers ? reviews : []);
}

export const main = () => within(screen.getByRole('main'));
export const titles = () =>
  main()
    .getAllByRole('heading', { level: 2 })
    .map((h) => h.textContent);
