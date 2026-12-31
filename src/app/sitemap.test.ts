import sitemap from './sitemap';

it('lists the pages that are ready, and the two legal ones', () => {
  const paths = sitemap().map(({ url }) => new URL(url).pathname);
  expect(paths).toEqual(['/', '/mentees', '/mentors', '/partners', '/privacy', '/terms']);
});
