import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PARTNERSHIP } from '@/content/requests';
import { mockFormServer } from '@/test/formServer';
import { SiteRequestForm } from './SiteRequestForm';

const server = mockFormServer();
beforeEach(() => {
  render(<SiteRequestForm form={PARTNERSHIP} />);
});

const type = (label: string, text: string) => userEvent.type(screen.getByLabelText(label), text);
const send = () => userEvent.click(screen.getByRole('button', { name: PARTNERSHIP.send }));

const fillWhoTheyAre = async () => {
  await type('Your name', 'Amaka Example');
  await type('Organization', 'Example University');
  await type('Work email', 'amaka@example.edu');
};

describe('SiteRequestForm, as part of a page', () => {
  it('offers the partnerships address to a person taken for a robot, and keeps their words', async () => {
    server.mockResolvedValue(new Response(null, { status: 403 }));
    await fillWhoTheyAre();
    await type('What do you have in mind?', 'xQ7');
    await userEvent.click(screen.getByLabelText('University'));
    await send();
    const message = screen.getByLabelText('What do you have in mind?');
    expect(message).toHaveAccessibleDescription(/in a sentence or two/);
    expect(server).not.toHaveBeenCalled();

    await userEvent.type(message, ' A talk for students');
    await send();
    expect(await screen.findByRole('link', { name: 'partnership@edufurther.org' })).toHaveAttribute(
      'href',
      expect.stringMatching(/^mailto:partnership@edufurther\.org\?subject=Partnering/),
    );
    expect(message).toHaveValue('xQ7 A talk for students');
  });

  it('gives up on a send that never ends', async () => {
    server.mockReturnValue(new Promise(() => {}));
    await fillWhoTheyAre();
    await type('What do you have in mind?', 'A talk for students');
    await userEvent.click(screen.getByLabelText('University'));
    vi.useFakeTimers();
    fireEvent.click(screen.getByRole('button', { name: PARTNERSHIP.send }));
    await act(() => vi.advanceTimersByTimeAsync(40_000));
    vi.useRealTimers();
    expect(screen.getByRole('alert')).toHaveTextContent('We couldn’t send that');
    expect(screen.getByRole('button', { name: PARTNERSHIP.send })).toBeEnabled();
  });

  it('asks for a kind of partnership, sends it, and offers another', async () => {
    await fillWhoTheyAre();
    await type('What do you have in mind?', 'A talk for students');
    await send();
    const kinds = screen.getByRole('radiogroup', { name: 'You’re reaching out as' });
    expect(kinds).toHaveAccessibleDescription('Choose one');
    expect(screen.getByLabelText('University')).toHaveFocus();

    await userEvent.click(screen.getByLabelText('Scholarship or funder'));
    expect(kinds).not.toHaveAttribute('aria-invalid');
    await send();
    await waitFor(() =>
      expect(screen.getByRole('heading', { name: PARTNERSHIP.sent.title })).toHaveFocus(),
    );
    expect(JSON.parse(server.mock.calls[0]![1].body)).toMatchObject({
      kind: 'partner',
      organization: 'Example University',
      partnership_kind: 'scholarship',
    });
    expect(screen.queryByRole('button', { name: 'Done' })).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: PARTNERSHIP.sent.again }));
    expect(screen.getByLabelText('Your name')).toHaveValue('');
    expect(screen.getByLabelText('Your name')).toHaveFocus();
  });
});
