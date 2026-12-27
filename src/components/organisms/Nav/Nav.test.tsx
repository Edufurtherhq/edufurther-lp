import { fireEvent, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import type { PageKey } from '@/lib/links';
import { Nav } from './Nav';

afterEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

const join = (name: string) => screen.getByRole('link', { name });
const SIGNUP = 'https://app.edufurther.org/signup?role=';

describe('Nav', () => {
  it.each<[PageKey, string, string]>([
    ['home', 'Join EduFurther', `${SIGNUP}mentee`],
    ['mentee', 'Join as a mentee', `${SIGNUP}mentee`],
    ['mentor', 'Apply to mentor', `${SIGNUP}mentor`],
    ['partner', 'Partner with us', '/partners#form'],
  ])('on %s, asks for "%s"', (active, name, href) => {
    render(<Nav active={active} />);
    expect(join(name)).toHaveAttribute('href', href);
  });

  it('marks the page you are on, and none on Home', () => {
    const { rerender } = render(<Nav active="mentor" />);
    expect(screen.getByRole('link', { current: 'page' })).toHaveTextContent('Mentor');
    rerender(<Nav active="home" />);
    expect(screen.queryByRole('link', { current: 'page' })).toBeNull();
  });

  it('remembers the pill chosen, and only Home uses it', () => {
    const { unmount } = render(<Nav active="home" />);
    const pill = screen.getByRole('link', { name: 'Mentor' });
    pill.addEventListener('click', (e) => e.preventDefault());
    fireEvent.click(pill);
    unmount();

    const home = render(<Nav active="home" />);
    expect(join('Join EduFurther')).toHaveAttribute('href', `${SIGNUP}mentor`);
    home.unmount();
    render(<Nav active="mentee" />);
    expect(join('Join as a mentee')).toHaveAttribute('href', `${SIGNUP}mentee`);
  });

  it('updates an open Home when a pill is opened in a new tab, here or in another', () => {
    render(<Nav active="home" />);
    const mentor = screen.getByRole('link', { name: 'Mentor' });
    fireEvent(mentor, new MouseEvent('auxclick', { bubbles: true, button: 2 }));
    expect(join('Join EduFurther')).toHaveAttribute('href', `${SIGNUP}mentee`);
    fireEvent(mentor, new MouseEvent('auxclick', { bubbles: true, button: 1 }));
    expect(join('Join EduFurther')).toHaveAttribute('href', `${SIGNUP}mentor`);

    localStorage.setItem('ef_role', 'mentee');
    fireEvent(window, new StorageEvent('storage'));
    expect(join('Join EduFurther')).toHaveAttribute('href', `${SIGNUP}mentee`);
  });

  it('works with storage blocked, and on the server', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    render(<Nav active="home" />);
    const pill = screen.getByRole('link', { name: 'Partner' });
    pill.addEventListener('click', (e) => e.preventDefault());
    fireEvent.click(pill);
    expect(join('Join EduFurther')).toHaveAttribute('href', `${SIGNUP}mentee`);
    expect(renderToString(<Nav active="home" />)).toContain('role=mentee');
  });
});
