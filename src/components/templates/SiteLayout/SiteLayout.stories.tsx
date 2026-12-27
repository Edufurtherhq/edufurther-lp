import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SiteLayout } from './SiteLayout';

const meta = {
  component: SiteLayout,
  parameters: { layout: 'fullscreen' },
  args: { active: 'mentee', children: <h1>Page content</h1> },
} satisfies Meta<typeof SiteLayout>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
