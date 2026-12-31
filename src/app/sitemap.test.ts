import sitemap from './sitemap';

it('lists every page, and the two legal ones', () => {
  const paths = sitemap().map(({ url }) => new URL(url).pathname);
  expect(paths).toEqual(['/', '/mentees', '/mentors', '/partners', '/privacy', '/terms']);
});
