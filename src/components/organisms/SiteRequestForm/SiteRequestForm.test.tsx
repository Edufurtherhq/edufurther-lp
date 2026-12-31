import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PARTNERSHIP } from '@/content/requests';
import { mockFormServer } from '@/test/formServer';
import { SiteRequestForm } from './SiteRequestForm';

const server = mockFormServer();
beforeEach(() => {
  render(<SiteRequestForm form={PARTNERSHIP} titleId="title" />);
});

const type = (label: string, text: string) => userEvent.type(screen.getByLabelText(label), text);
const send = () => userEvent.click(screen.getByRole('button', { name: PARTNERSHIP.send }));

describe('SiteRequestForm, as part of a page', () => {
  it('asks for a kind of partnership, sends it, and offers another', async () => {
    await type('Your name', 'Amaka Example');
    await type('Organization', 'Example University');
    await type('Work email', 'amaka@example.edu');
    await type('Message', 'A talk for applicants');
    await send();
    const kind = screen.getByLabelText('Kind of partnership');
    expect(kind).toHaveFocus();
    expect(kind).toHaveAccessibleDescription('Choose one');

    await userEvent.selectOptions(kind, 'Scholarship body');
    expect(kind).not.toHaveAttribute('aria-invalid');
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
  });
});
