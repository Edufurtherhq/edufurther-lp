import type { Preview } from '@storybook/nextjs-vite';
import '../src/styles/globals.css';

const preview: Preview = {
  parameters: {
    layout: 'padded',
    a11y: { test: 'error' },
    // The grounds the site's sections use, for pieces drawn on them.
    backgrounds: {
      options: {
        navy: { name: 'Navy', value: 'var(--navy-900)' },
        action: { name: 'Action blue', value: 'var(--action-primary)' },
        blue: { name: 'Blue', value: 'var(--surface-brand-subtle)' },
      },
    },
  },
};

export default preview;
