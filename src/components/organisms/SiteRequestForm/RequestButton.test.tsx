import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NOMINATION, PAID_INTEREST } from '@/content/requests';
import { track } from '@/lib/analytics/events';
import { mockDialog } from '@/test/dialog';
import { RequestButton } from './RequestButton';

vi.mock('@/lib/analytics/events');

const server = vi.fn();
beforeEach(() => {
  mockDialog();
  Element.prototype.scrollIntoView = vi.fn();
  vi.stubGlobal('fetch', server);
  server.mockResolvedValue(new Response(null, { status: 202 }));
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

const COULD_NOT = /We couldn’t send that/;
const dialog = () => within(screen.getByRole('dialog'));
const type = (label: string, text: string) => userEvent.type(dialog().getByLabelText(label), text);
const YES = 'Yes, they’re happy to be contacted.';
const press = (name: string) => userEvent.click(dialog().getByRole('button', { name }));

async function openNomination() {
  render(<RequestButton form={NOMINATION}>Nominate a mentor</RequestButton>);
  await userEvent.click(screen.getByRole('button', { name: 'Nominate a mentor' }));
  await type('Your name', 'Amaka Example');
  await type('Your email address', 'amaka@example.com');
  await type('Their name', 'Kofi Example');
}
async function openPaid() {
  render(<RequestButton form={PAID_INTEREST}>Tell me</RequestButton>);
  await userEvent.click(screen.getByRole('button', { name: 'Tell me' }));
}
async function sendPaid() {
  await type('Your name', 'Amaka Example');
  await type('Your email address', 'amaka@example.com');
  await press(PAID_INTEREST.send);
}

describe('RequestButton', () => {
  it('opens on its title', async () => {
    await openPaid();
    expect(screen.getByRole('dialog', { name: PAID_INTEREST.title })).toBeInTheDocument();
    expect(dialog().getByRole('heading', { name: PAID_INTEREST.title })).toHaveFocus();
  });

  it('will not send without a way to reach the nominee', async () => {
    await openNomination();
    await press(NOMINATION.send);
    const email = dialog().getByLabelText('Their email address');
    expect(email).toHaveFocus();
    expect(email).toHaveAccessibleDescription(/Add their email or LinkedIn/);
    expect(server).not.toHaveBeenCalled();
    await type('Their LinkedIn profile', 'linkedin.com/in/kofi-example');
    expect(email).not.toHaveAttribute('aria-invalid');
  });

  it('asks for either way to reach them, not both', async () => {
    await openNomination();
    expect(dialog().getByLabelText('Their email address')).not.toBeRequired();
    expect(dialog().getByLabelText('Their LinkedIn profile')).not.toBeRequired();
    expect(dialog().getByLabelText('Their name')).toBeRequired();
  });

  it('sends a nomination, thanks them, and keeps who they are for the next', async () => {
    await openNomination();
    await type('Their LinkedIn profile', 'linkedin.com/in/kofi-example');
    await userEvent.click(dialog().getByLabelText(YES));
    await press(NOMINATION.send);
    expect(await screen.findByRole('heading', { name: NOMINATION.sent.title })).toHaveFocus();
    expect(JSON.parse(server.mock.calls[0]![1].body)).toMatchObject({
      kind: 'nomination',
      nominee_linkedin: 'linkedin.com/in/kofi-example',
      nominee_agreed: 'yes',
    });
    expect(track).toHaveBeenCalledWith('site_request_submitted', { kind: 'nomination' });

    await press(NOMINATION.sent.again!);
    expect(dialog().getByLabelText('Your name')).toHaveValue('Amaka Example');
    expect(dialog().getByLabelText('Their name')).toHaveValue('');
  });

  it.each([
    [
      'too many were sent',
      () => Promise.resolve(new Response(null, { status: 429 })),
      /Try again later/,
    ],
    ['the server failed', () => Promise.resolve(new Response(null, { status: 502 })), COULD_NOT],
    ['there is no connection', () => Promise.reject(new TypeError('offline')), COULD_NOT],
  ])('keeps what was typed when %s', async (_, answer, says) => {
    server.mockImplementation(answer);
    await openPaid();
    await sendPaid();
    expect(await dialog().findByText(says)).toBeInTheDocument();
    expect(dialog().getByLabelText('Your name')).toHaveValue('Amaka Example');
    expect(track).not.toHaveBeenCalled();
  });

  it('shows what the server refused', async () => {
    const errors = { email: 'Enter an email like name@example.com' };
    server.mockResolvedValue(Response.json({ errors }, { status: 422 }));
    await openPaid();
    await sendPaid();
    await waitFor(() => expect(dialog().getByLabelText('Your email address')).toHaveFocus());
    expect(dialog().getByLabelText('Your email address')).toBeInvalid();
  });

  it('never answers for them: a choice left open is asked for', async () => {
    await openNomination();
    await type('Their email address', 'kofi@example.com');
    await press(NOMINATION.send);
    const group = await dialog().findByRole('radiogroup', { description: 'Choose one' });
    await waitFor(() => expect(within(group).getAllByRole('radio')[0]).toHaveFocus());
    expect(server).not.toHaveBeenCalled();
    await userEvent.click(within(group).getAllByRole('radio')[1]!);
    expect(group).not.toHaveAttribute('aria-invalid');
  });

  it('starts again after a thank you, however that was closed', async () => {
    await openPaid();
    await sendPaid();
    await screen.findByRole('heading', { name: PAID_INTEREST.sent.title });
    await press('Close');
    await userEvent.click(screen.getByRole('button', { name: 'Tell me' }));
    expect(dialog().getByLabelText('Your name')).toHaveValue('');
  });

  it('sends once, however often it is pressed', async () => {
    const held = Promise.withResolvers<Response>();
    server.mockReturnValue(held.promise);
    await openPaid();
    await sendPaid();
    fireEvent.submit(dialog().getByRole('button', { name: 'Sending…' }).closest('form')!);
    expect(server).toHaveBeenCalledOnce();
    held.resolve(new Response(null, { status: 202 }));
    expect(await screen.findByRole('heading', { name: PAID_INTEREST.sent.title })).toBeVisible();
    await press('Done');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('says what is wrong on leaving a field, and stops once it is right', async () => {
    await openPaid();
    const email = dialog().getByLabelText('Your email address');
    await userEvent.type(email, 'amaka');
    // By aria: the browser's own :invalid is never shown.
    expect(email).not.toHaveAttribute('aria-invalid');
    await userEvent.tab();
    expect(email).toHaveAttribute('aria-invalid', 'true');
    await userEvent.type(email, '@example.com');
    expect(email).not.toHaveAttribute('aria-invalid');
  });

  it('has what was typed when it is opened again', async () => {
    await openPaid();
    await type('Your name', 'Amaka');
    fireEvent(screen.getByRole('dialog'), new Event('close'));
    expect(screen.queryByRole('dialog')).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Tell me' }));
    expect(dialog().getByLabelText('Your name')).toHaveValue('Amaka');
  });

  it('closes on a press outside, not on one that began inside', async () => {
    await openPaid();
    const outside = screen.getByRole('dialog');
    fireEvent.pointerDown(dialog().getByLabelText('Your name'));
    fireEvent.click(outside);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.pointerDown(outside);
    fireEvent.click(outside);
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
