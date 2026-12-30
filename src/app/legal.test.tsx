import { render, screen, within } from '@testing-library/react';
import NotFound from './not-found';
import PrivacyPage from './privacy/page';
import TermsPage from './terms/page';

const main = () => within(screen.getByRole('main'));

it('Privacy names its date, its tables and where to write', () => {
  render(<PrivacyPage />);
  expect(main().getByRole('heading', { level: 1, name: 'Privacy Policy' })).toBeInTheDocument();
  expect(main().getByText('Effective date: 2 October 2026')).toBeInTheDocument();
  expect(main().getAllByRole('heading', { level: 2 })).toHaveLength(12);
  expect(main().getAllByRole('table')).toHaveLength(3);
  expect(main().getAllByRole('link', { name: 'privacy@edufurther.org' })[0]).toHaveAttribute(
    'href',
    'mailto:privacy@edufurther.org',
  );
});

it('Terms has every section, and leads to Privacy', () => {
  render(<TermsPage />);
  expect(main().getAllByRole('heading', { level: 2 })).toHaveLength(15);
  expect(main().getAllByRole('link', { name: 'Privacy Policy' })[0]).toHaveAttribute(
    'href',
    '/privacy',
  );
});

it('a wrong address leads back', () => {
  render(<NotFound />);
  expect(main().getByRole('link', { name: 'Go to Home' })).toHaveAttribute('href', '/');
});
