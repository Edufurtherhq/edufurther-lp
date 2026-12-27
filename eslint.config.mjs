import next from 'eslint-config-next';

const RAW_HEX = '/(^|[\\s(:,])#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\\b/';
const message = 'Raw hex colour: use a token from src/styles/tokens.';

const config = [
  ...next,
  { ignores: ['.next/**', 'node_modules/**', '.review/**', 'coverage/**', 'storybook-static/**'] },
  {
    files: ['src/**/*.{ts,tsx}', 'scripts/**/*.mjs'],
    rules: { 'max-lines': ['error', { max: 1000, skipComments: true, skipBlankLines: true }] },
  },
  // check-boundaries covers components; this covers pages.
  {
    files: ['src/app/**/*.{ts,tsx}'],
    ignores: ['**/*.test.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        { selector: `Literal[value=${RAW_HEX}]`, message },
        { selector: `TemplateElement[value.raw=${RAW_HEX}]`, message },
      ],
    },
  },
];

export default config;
