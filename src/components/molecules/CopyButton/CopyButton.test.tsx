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

const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

describe('CopyButton', () => {
  it('copies, says so for two seconds, then settles', async () => {
    const write = vi.fn().mockResolvedValue(undefined);
    clipboard(write);
    render(<CopyButton value="https://example.org" what="your link" />);
    expect(screen.getByRole('button', { name: /^Copy your link$/ })).toBeInTheDocument();
    await press();
    expect(write).toHaveBeenCalledWith('https://example.org');
    expect(screen.getByRole('status')).toHaveTextContent('Copied');
    act(() => void vi.advanceTimersByTime(2000));
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('an earlier failure never overwrites a later success', async () => {
    clipboard(vi.fn().mockRejectedValueOnce(new Error('denied')).mockResolvedValue(undefined));
    render(<CopyButton value="x" what="your link" />);
    await press();
    await press();
    await wait(100);
    expect(screen.getByRole('status')).toHaveTextContent('Copied');
  });

  it.each([
    ['the browser refuses', () => Promise.reject(new Error('denied'))],
    ['there is no clipboard', undefined],
  ])('never claims success when %s', async (_, write) => {
    clipboard(write);
    render(<CopyButton value="x" what="your link" />);
    await press();
    await wait(100);
    expect(screen.getByRole('status')).toHaveTextContent("Couldn't copy");
    expect(screen.getByRole('status')).not.toHaveClass('sr-only');
    expect(screen.getByRole('button', { name: 'Try again to copy your link' })).toBeInTheDocument();

    // It stays until the next try, and a second failure is a change of its own.
    await wait(5000);
    expect(screen.getByRole('status')).toHaveTextContent("Couldn't copy");
    await press();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
    await wait(100);
    expect(screen.getByRole('status')).toHaveTextContent("Couldn't copy");
  });
});
