import { render, screen } from '@testing-library/react';
import { mockIntersection, mockReducedMotion } from '@/test/intersection';
import { CountUp } from './CountUp';

let frames: FrameRequestCallback[] = [];
const frame = (now: number) => frames.splice(0).forEach((f) => f(now));

beforeEach(() => {
  frames = [];
  vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => frames.push(f));
  vi.stubGlobal('cancelAnimationFrame', () => {
    frames = [];
  });
  vi.spyOn(performance, 'now').mockReturnValue(0);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const drawn = (el: HTMLElement) => el.querySelector('[aria-hidden]')?.textContent;

describe('CountUp', () => {
  it('waits at zero, counts when seen, and always tells screen readers the final number', () => {
    mockReducedMotion(false);
    const view = mockIntersection();
    const { container } = render(<CountUp value={1000} suffix="+" />);
    expect(drawn(container)).toBe('1,000+');
    view.show(false);
    expect(drawn(container)).toBe('0+');
    view.show(true);
    frame(1000);
    expect(drawn(container)).toBe('875+');
    expect(screen.getByText('1,000+')).toHaveClass('sr-only');
    frame(2000);
    expect(drawn(container)).toBe('1,000+');
  });

  it('shows the final number at once with reduced motion', () => {
    mockReducedMotion(true);
    const view = mockIntersection();
    const { container } = render(<CountUp value={4.7} decimals={1} />);
    view.show(true);
    expect(drawn(container)).toBe('4.7');
    expect(frames).toHaveLength(0);
  });
});
