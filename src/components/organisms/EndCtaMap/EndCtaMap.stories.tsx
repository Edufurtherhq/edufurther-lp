import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mentors } from '@/test/people';
import { EndCtaMap } from './EndCtaMap';

const meta = {
  component: EndCtaMap,
  args: {
    title: ['Your story starts with', { text: 'one conversation.', tone: 'mint' }],
    lead: 'Find someone who’s been there. Ask the questions. Take your next step.',
    people: mentors.map((m) => ({ id: m.handle, initials: m.initials, src: m.photo })),
    search: {
      label: 'School, programme or topic',
      placeholder: 'Search by school, programme or area of guidance',
      countryLabel: 'Preferred study destination',
      cta: 'Find your mentor',
    },
  },
} satisfies Meta<typeof EndCtaMap>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {
  args: {
    children: (
      <>
        Studied abroad? <a href="#mentors">Become a mentor</a>
      </>
    ),
  },
};
/** No mentors could be read. */
export const Bare: Story = { args: { people: [] } };
