import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { LegalPage } from './LegalPage';

const meta = {
  component: LegalPage,
  parameters: { layout: 'fullscreen' },
  args: {
    page: 'terms',
    effective: '2 October 2026',
    children: (
      <>
        <h2>1. A heading</h2>
        <p>
          A paragraph with <strong>something bold</strong> and <a href="/privacy">a link</a>.
        </p>
        <ul>
          <li>One point</li>
          <li>Another point</li>
        </ul>
      </>
    ),
  },
} satisfies Meta<typeof LegalPage>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
