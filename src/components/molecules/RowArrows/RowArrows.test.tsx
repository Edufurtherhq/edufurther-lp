import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { mockReducedMotion, mockResize } from '@/test/intersection';
import { RowArrows } from './RowArrows';

const scrollBy = vi.fn();
let resized: () => void;

/** A row 1000 wide holding 3000, its cards 400 apart. */
function setUp() {
  render(
    <>
      <RowArrows rowId="row" label="mentors" />
      <ul id="row">
        <li />
        <li />
      </ul>
    </>,
  );
  const row = document.getElementById('row')!;
  Object.defineProperties(row, {
    clientWidth: { value: 1000 },
    scrollWidth: { value: 3000 },
    scrollBy: { value: scrollBy },
  });
  row.children[1]!.getBoundingClientRect = () => ({ left: 400 }) as DOMRect;
  act(() => resized());
  return row;
}
const back = () => screen.getByRole('button', { name: 'Previous mentors' });
const next = () => screen.getByRole('button', { name: 'Next mentors' });

beforeEach(() => {
  scrollBy.mockClear();
  mockReducedMotion(false);
  resized = mockResize();
});
afterEach(() => vi.unstubAllGlobals());

it('moves by the whole cards in view', async () => {
  setUp();
  await userEvent.click(next());
  expect(scrollBy).toHaveBeenLastCalledWith({ left: 800, behavior: 'smooth' });
  await userEvent.click(back());
  expect(scrollBy).toHaveBeenLastCalledWith({ left: -800, behavior: 'smooth' });
});

it('says which way is left to go', () => {
  const row = setUp();
  expect(back()).toHaveAttribute('aria-disabled', 'true');
  expect(next()).toHaveAttribute('aria-disabled', 'false');
  row.scrollLeft = 2000;
  fireEvent.scroll(row);
  expect(back()).toHaveAttribute('aria-disabled', 'false');
  expect(next()).toHaveAttribute('aria-disabled', 'true');
});

it('jumps instead of sliding for people who want less motion', async () => {
  mockReducedMotion(true);
  setUp();
  await userEvent.click(next());
  expect(scrollBy).toHaveBeenLastCalledWith({ left: 800, behavior: 'auto' });
});

it('does nothing without its row', async () => {
  render(<RowArrows rowId="missing" label="mentors" />);
  await userEvent.click(next());
  expect(scrollBy).not.toHaveBeenCalled();
});
