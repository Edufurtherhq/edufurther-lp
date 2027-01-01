import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Rating } from './Rating';

const meta = { component: Rating, args: { value: 4.7 } } satisfies Meta<typeof Rating>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Rated: Story = {};
export const New: Story = { args: { value: null } };
export const InALine: Story = { args: { said: 'rated' } };
export const StarAfter: Story = { args: { starAfter: true } };
export const Large: Story = { args: { size: 20 } };
