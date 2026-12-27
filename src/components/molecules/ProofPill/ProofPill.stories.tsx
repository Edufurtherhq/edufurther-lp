import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Rating } from '../Rating/Rating';
import { ProofPill } from './ProofPill';

const people = [
  { id: '1', initials: 'AO' },
  { id: '2', initials: 'TF' },
  { id: '3', initials: 'KM' },
  { id: '4', initials: 'ZB' },
  { id: '5', initials: 'LN' },
];

const meta = {
  component: ProofPill,
  args: { people, children: '1,000+ community members' },
} satisfies Meta<typeof ProofPill>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = { globals: { backgrounds: { value: 'blue' } } };
export const Dark: Story = { args: { tone: 'dark' }, globals: { backgrounds: { value: 'navy' } } };
export const NoFaces: Story = { args: { people: [] }, globals: { backgrounds: { value: 'blue' } } };
export const WithRating: Story = {
  args: {
    children: (
      <>
        <Rating value={4.7} /> average mentor rating
      </>
    ),
  },
  globals: { backgrounds: { value: 'blue' } },
};
