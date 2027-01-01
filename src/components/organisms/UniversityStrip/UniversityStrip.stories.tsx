import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { schools } from '@/test/people';
import { UniversityStrip } from './UniversityStrip';

const meta = {
  component: UniversityStrip,
  args: { heading: 'Our mentors study and work at', schools },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof UniversityStrip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Four: Story = {};
export const Many: Story = {
  args: {
    schools: [...schools, 'Elm Polytechnic', 'Fir Academy of Science and Technology', 'Gorse'],
  },
};
export const Follows: Story = { args: { place: 'follows' } };
export const Inside: Story = { args: { place: 'inside' } };
