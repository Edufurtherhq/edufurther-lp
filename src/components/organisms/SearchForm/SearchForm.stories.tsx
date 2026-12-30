import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FIND_YOUR_MENTOR } from '@/content/home';
import { SearchForm } from './SearchForm';

const meta = {
  component: SearchForm,
  args: {
    label: 'School, programme or topic',
    placeholder: 'Search by school, programme or area of guidance',
    countryLabel: 'Preferred study destination',
    cta: FIND_YOUR_MENTOR,
  },
} satisfies Meta<typeof SearchForm>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AnyCountry: Story = {
  args: {
    placeholder: 'School, programme or topic',
    countryLabel: 'Country',
    anyCountry: 'Any country',
    cta: 'Find a mentor',
  },
};
export const OnNavy: Story = { globals: { backgrounds: { value: 'navy' } } };
