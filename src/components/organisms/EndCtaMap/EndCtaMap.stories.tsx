import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { HOME_SEARCH } from '@/content/home';
import { toFaces } from '@/lib/mentors';
import { mentors } from '@/test/people';
import { EndCtaMap } from './EndCtaMap';

const meta = {
  component: EndCtaMap,
  args: {
    title: ['Your story starts with', { text: 'one conversation.', tone: 'mint' }],
    people: toFaces(mentors),
    search: HOME_SEARCH,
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
