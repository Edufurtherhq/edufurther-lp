import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { NOMINATION, PAID_INTEREST, PARTNERSHIP } from '@/content/requests';
import { SiteRequestForm } from './SiteRequestForm';

const meta = {
  component: SiteRequestForm,
  args: { form: NOMINATION, titleId: 'title', onDone: () => {} },
} satisfies Meta<typeof SiteRequestForm>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Answers every form with this status. */
const answering = (status: number) => () => {
  const before = window.fetch;
  window.fetch = async () => new Response(null, { status });
  return () => {
    window.fetch = before;
  };
};
const fillAndSend: Story['play'] = async ({ canvas, userEvent }) => {
  await userEvent.type(canvas.getByLabelText('Your name'), 'Amaka Example');
  await userEvent.type(canvas.getByLabelText('Your email address'), 'amaka@example.com');
  await userEvent.click(canvas.getByRole('button'));
};

export const Nomination: Story = {};
export const PaidInterest: Story = { args: { form: PAID_INTEREST } };
/** Part of a page: nothing to close. */
export const Partnership: Story = { args: { form: PARTNERSHIP, onDone: undefined } };
export const WithMistakes: Story = {
  play: ({ canvas, userEvent }) =>
    userEvent.click(canvas.getByRole('button', { name: NOMINATION.send })),
};
export const CouldNotSend: Story = {
  args: { form: PAID_INTEREST },
  beforeEach: answering(502),
  play: fillAndSend,
};
/** Taken for a robot, which may be wrong. */
export const Blocked: Story = { ...CouldNotSend, beforeEach: answering(403) };
export const TooMany: Story = { ...CouldNotSend, beforeEach: answering(429) };
export const Sent: Story = {
  args: { form: PAID_INTEREST },
  beforeEach: answering(202),
  play: fillAndSend,
};
