import { render, screen } from '@testing-library/react';
import { siteStats } from '@/test/people';
import { StatGrid, type StatItem } from './StatGrid';

const items: StatItem[] = [
  { key: 'communityMembers', label: 'community members' },
  { key: 'sessionsHeld', label: 'sessions held' },
  { key: 'averageRating', label: 'average mentor rating' },
];
const tiles = () => screen.queryAllByRole('listitem').map((li) => li.querySelector('.sr-only'));

describe('StatGrid', () => {
  it('shows each number as it is worded', () => {
    render(<StatGrid title="Our numbers" stats={siteStats} items={items} />);
    expect(tiles().map((n) => n?.textContent)).toEqual(['1,000+', '450+', '4.7']);
  });

  it('drops a number under its minimum', () => {
    render(
      <StatGrid title="Our numbers" stats={{ ...siteStats, sessionsHeld: 99 }} items={items} />,
    );
    expect(tiles()).toHaveLength(2);
    expect(screen.queryByText('sessions held')).not.toBeInTheDocument();
  });

  it('hides when one number is left, or none could be read', () => {
    const { container, rerender } = render(
      <StatGrid
        title="Our numbers"
        stats={{ ...siteStats, sessionsHeld: 99, averageRating: null }}
        items={items}
      />,
    );
    expect(container).toBeEmptyDOMElement();
    rerender(<StatGrid title="Our numbers" stats={null} items={items} />);
    expect(container).toBeEmptyDOMElement();
  });
});
