import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TOOLKIT } from '@/content/mentors';
import { mockIntersection } from '@/test/intersection';
import { MentorToolkit } from './MentorToolkit';

beforeEach(() => {
  mockIntersection();
});
afterEach(() => vi.unstubAllGlobals());

const NAMES = Object.values(TOOLKIT).map(({ name }) => name);
const tab = (name: string) => screen.getByRole('tab', { name });
const current = () => screen.getByRole('tab', { selected: true });

it('has a tab for each tool, with its words', () => {
  render(<MentorToolkit />);
  expect(screen.getByRole('tablist', { name: 'Mentoring tools' })).toBeInTheDocument();
  expect(screen.getAllByRole('tab').map((one) => one.getAttribute('aria-controls'))).toEqual(
    screen.getAllByRole('tabpanel').map((panel) => panel.id),
  );
  NAMES.forEach((name) => {
    const panel = screen.getByRole('tabpanel', { name });
    expect(panel.id).toBe(tab(name).getAttribute('aria-controls'));
  });
  expect(current()).toBe(tab(TOOLKIT.workspace.name));
});

it('shows the tool that is chosen, and stays longer on it', async () => {
  const { container } = render(<MentorToolkit />);
  const isLonger = () => container.querySelector('.motion-fill')!.classList.contains('longer');
  expect(isLonger()).toBe(false);
  await userEvent.click(tab(TOOLKIT.messages.name));
  expect(current()).toBe(tab(TOOLKIT.messages.name));
  expect(isLonger()).toBe(true);
  expect(screen.getByText('Write a message…').closest('[hidden]')).toBeNull();
  expect(screen.getByText('Welcome back, Amina').closest('[hidden]')).not.toBeNull();
});

it('moves with the arrow keys, round both ends', async () => {
  render(<MentorToolkit />);
  await userEvent.tab();
  expect(current()).toHaveFocus();
  const pressed = async (key: string) => {
    await userEvent.keyboard(`{${key}}`);
    expect(current()).toHaveFocus();
    return current();
  };
  const [first, last] = [tab(NAMES[0]!), tab(NAMES.at(-1)!)];
  expect(await pressed('ArrowLeft')).toBe(last);
  expect(await pressed('ArrowRight')).toBe(first);
  expect(await pressed('ArrowRight')).toBe(tab(NAMES[1]!));
  expect(await pressed('End')).toBe(last);
  expect(await pressed('Home')).toBe(first);
  expect(await pressed('a')).toBe(first);
  // The browser's own Back.
  await userEvent.keyboard('{Alt>}{ArrowLeft}{/Alt}');
  expect(current()).toBe(first);
});

it('moves on when a tool has had its time, and can be stopped', async () => {
  const { container } = render(<MentorToolkit />);
  const bar = container.querySelector('.motion-fill')!;
  // jsdom has no AnimationEvent, so React listens for the old name there.
  fireEvent(bar, createEvent('webkitAnimationEnd', bar, { bubbles: true }));
  expect(current()).toBe(tab(NAMES[1]!));
  await userEvent.click(screen.getByRole('button', { name: 'Pause: Mentoring tools' }));
  expect(container.querySelector('[data-still]')).not.toBeNull();
});

it('gives the call the whole window, as the app does', async () => {
  render(<MentorToolkit />);
  expect(screen.getByText('Settings')).toBeInTheDocument();
  await userEvent.click(tab(TOOLKIT.video.name));
  expect(screen.queryByText('Settings')).toBeNull();
});
