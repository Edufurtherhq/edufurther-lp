import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { mockReducedMotion } from '@/test/intersection';
import { Marquee } from './Marquee';

afterEach(() => vi.unstubAllGlobals());

const row = (
  <Marquee label="Schools">
    <a href="/x">Alder</a>
  </Marquee>
);

describe('Marquee', () => {
  it('says each item once: the second copy is hidden and cannot be reached', () => {
    mockReducedMotion(false);
    const { container } = render(row);
    expect(screen.getAllByRole('link', { name: 'Alder' })).toHaveLength(1);
    expect(container.querySelector('[aria-hidden="true"][inert]')).toHaveTextContent('Alder');
  });

  it('stops and starts with its button', async () => {
    mockReducedMotion(false);
    render(row);
    await userEvent.click(screen.getByRole('button', { name: 'Pause: Schools' }));
    expect(screen.getByRole('group', { name: 'Schools' })).toHaveAttribute('data-paused');
    await userEvent.click(screen.getByRole('button', { name: 'Play: Schools' }));
    expect(screen.getByRole('group', { name: 'Schools' })).not.toHaveAttribute('data-paused');
  });

  it('goes back to its start once focus leaves', () => {
    mockReducedMotion(false);
    const { container } = render(row);
    const link = screen.getByRole('link', { name: 'Alder' });
    const viewport = container.querySelector('.viewport')!;
    act(() => link.focus());
    viewport.scrollLeft = 200;
    act(() => link.blur());
    expect(viewport.scrollLeft).toBe(0);
  });

  it('while paused, stays where it was scrolled to; Play sends it back', async () => {
    mockReducedMotion(false);
    const { container } = render(row);
    const viewport = container.querySelector('.viewport')!;
    await userEvent.click(screen.getByRole('button', { name: 'Pause: Schools' }));
    viewport.scrollLeft = 200;
    fireEvent.scroll(viewport);
    expect(viewport.scrollLeft).toBe(200);
    await userEvent.click(screen.getByRole('button', { name: 'Play: Schools' }));
    expect(viewport.scrollLeft).toBe(0);
  });

  it('with reduced motion, the row can be scrolled from the keyboard', () => {
    mockReducedMotion(true);
    render(row);
    expect(screen.getByRole('group', { name: 'Schools' })).toHaveAttribute('tabindex', '0');
  });
});
