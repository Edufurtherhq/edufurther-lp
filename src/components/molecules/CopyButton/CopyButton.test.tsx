import { act, fireEvent, render, screen } from '@testing-library/react';
import { CopyButton } from './CopyButton';

const clipboard = (writeText?: (text: string) => Promise<void>) =>
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: writeText && { writeText },
  });

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  clipboard();
});

const press = () => act(async () => void fireEvent.click(screen.getByRole('button')));

describe('CopyButton', () => {
  it('copies, says so for two seconds, then settles', async () => {
    const write = vi.fn().mockResolvedValue(undefined);
    clipboard(write);
    render(<CopyButton value="https://example.org" label="Copy your link" />);
    await press();
    expect(write).toHaveBeenCalledWith('https://example.org');
    expect(screen.getByRole('status')).toHaveTextContent('Copied');
    act(() => void vi.advanceTimersByTime(2000));
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it.each([
    ['the browser refuses', () => Promise.reject(new Error('denied'))],
    ['there is no clipboard', undefined],
  ])('never claims success when %s', async (_, write) => {
    clipboard(write);
    render(<CopyButton value="x" label="Copy your link" />);
    await press();
    expect(screen.getByRole('status')).toHaveTextContent("Couldn't copy");
  });
});
