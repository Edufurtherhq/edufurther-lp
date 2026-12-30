import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { amaka, schools } from '@/test/people';
import { RouteMap } from './RouteMap';

const people = ['United Kingdom', 'United States', 'Türkiye', 'Malaysia', 'South Africa'].map(
  (country) => ({ ...amaka, handle: country, country }),
);

const meta = {
  component: RouteMap,
  args: { people, origin: 'Amaka, in Lagos' },
} satisfies Meta<typeof RouteMap>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Mentors: Story = {};
export const OneMentor: Story = { args: { people: people.slice(0, 1) } };
export const Globe: Story = {
  args: {
    tone: 'globe',
    people: people.map((who, i) => ({
      ...who,
      school: i % 4 ? schools[i]! : 'The Example University of Science, Technology and Arts',
    })),
  },
  decorators: [(Drawn) => <div style={{ maxWidth: 740, padding: 48 }}>{Drawn()}</div>],
};
export const NoMentors: Story = { args: { people: [] } };
