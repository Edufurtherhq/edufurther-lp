import { render, screen } from '@testing-library/react';
import { TOOLS } from '@/content/tools';
import { ToolCards } from './ToolCards';

const [finder, fundable] = TOOLS;

it('links a live tool, and only says so of one that is coming', () => {
  render(
    <ToolCards
      tools={[{ ...finder!, href: 'https://tool.example' }, fundable!]}
      lead="Free tools."
    />,
  );
  const link = screen.getByRole('link');
  expect(link).toHaveAttribute('href', 'https://tool.example');
  expect(link).toHaveAttribute('data-tool', 'Scholarship Finder');
  expect(link).toHaveTextContent('Find scholarships');
  expect(link).not.toHaveTextContent('Coming soon');
  expect(screen.getByRole('heading', { name: 'Fundable' })).toBeInTheDocument();
  expect(screen.getAllByText('Coming soon')).toHaveLength(1);
});

it('can say the same on every link', () => {
  render(<ToolCards tools={[finder!]} lead="Free tools." go="Try it free" />);
  expect(screen.getByRole('link')).toHaveTextContent('Try it free');
});
