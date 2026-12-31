import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { JOURNEY } from '@/content/partners';
import { mockIntersection } from '@/test/intersection';
import { PartnerJourney } from './PartnerJourney';

beforeEach(() => {
  mockIntersection();
});
afterEach(() => vi.unstubAllGlobals());

const STAGES = Object.values(JOURNEY);
const tab = (i: number) => screen.getByRole('tab', { name: new RegExp(`^${STAGES[i]!.name}`) });
const current = () => screen.getByRole('tab', { selected: true });

it('has a stage for each part of the way, with what a partner can do then', () => {
  render(<PartnerJourney />);
  expect(screen.getAllByRole('tab')).toHaveLength(STAGES.length);
  STAGES.forEach(({ offer }, i) => {
    const panel = document.getElementById(tab(i).getAttribute('aria-controls')!);
    expect(panel).toHaveAttribute('aria-labelledby', tab(i).id);
    expect(panel).toHaveTextContent(offer);
  });
  expect(current()).toBe(tab(0));
});

it('shows the stage that is chosen, and stays longer on it', async () => {
  const { container } = render(<PartnerJourney />);
  const bar = () => container.querySelector('.motion-fill')!;
  expect(bar()).not.toHaveClass('longer');
  await userEvent.click(tab(2));
  expect(current()).toBe(tab(2));
  expect(bar()).toHaveClass('longer');
});

it('moves up and down with the keyboard, as they are drawn', async () => {
  render(<PartnerJourney />);
  expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');
  await userEvent.tab();
  await userEvent.keyboard('{ArrowDown}');
  expect(tab(1)).toHaveFocus();
  await userEvent.keyboard('{ArrowUp}{ArrowUp}');
  expect(tab(3)).toHaveFocus();
  expect(current()).toBe(tab(3));
});
