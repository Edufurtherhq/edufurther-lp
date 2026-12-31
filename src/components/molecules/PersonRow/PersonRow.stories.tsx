import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { studyAt } from '@/lib/mentors';
import { amaka } from '@/test/people';
import { PersonRow } from './PersonRow';

const meta = {
  component: PersonRow,
  args: {
    photo: amaka.photo,
    initials: amaka.initials,
    name: amaka.name,
    study: studyAt(amaka),
    size: 52,
  },
} satisfies Meta<typeof PersonRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NothingKnown: Story = { args: { photo: null, study: null } };
