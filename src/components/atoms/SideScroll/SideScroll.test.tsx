import { act, render, screen } from '@testing-library/react';
import { SideScroll } from './SideScroll';

let look: () => void;
const wide = (px: number) =>
  Object.defineProperties(screen.getByText('words').parentElement!, {
    scrollWidth: { value: px, configurable: true },
    clientWidth: { value: 300, configurable: true },
  });

beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(call: () => void) {
        look = call;
      }
      observe() {}
      disconnect() {}
    },
  );
  render(
    <SideScroll label="Prices">
      <p>words</p>
    </SideScroll>,
  );
});
afterEach(() => vi.unstubAllGlobals());

describe('SideScroll', () => {
  it('can be reached and is named while there is more to the side', () => {
    wide(500);
    act(() => look());
    expect(screen.getByRole('region', { name: 'Prices' })).toHaveAttribute('tabindex', '0');
  });

  it('is no stop for the keyboard while everything fits, and is again once it does not', () => {
    wide(300);
    act(() => look());
    expect(screen.queryByRole('region')).toBeNull();
    expect(screen.getByText('words').parentElement).not.toHaveAttribute('tabindex');
    wide(500);
    act(() => look());
    expect(screen.getByRole('region', { name: 'Prices' })).toBeInTheDocument();
  });
});
