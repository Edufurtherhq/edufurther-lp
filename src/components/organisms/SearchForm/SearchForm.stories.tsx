import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { HOME_SEARCH } from '@/content/home';
import { MENTEE_SEARCH } from '@/content/mentees';
import { SearchForm } from './SearchForm';

const meta = {
  component: SearchForm,
  args: HOME_SEARCH,
} satisfies Meta<typeof SearchForm>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AnyCountry: Story = { args: MENTEE_SEARCH };
export const OnNavy: Story = { globals: { backgrounds: { value: 'navy' } } };
