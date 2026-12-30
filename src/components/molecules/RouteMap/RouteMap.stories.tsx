import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { amaka } from '@/test/people';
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
export const NoMentors: Story = { args: { people: [] } };
